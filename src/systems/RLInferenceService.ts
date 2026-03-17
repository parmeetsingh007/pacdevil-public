import * as ort from 'onnxruntime-web';

export class RLInferenceService {
    private session: ort.InferenceSession | null = null;
    private modelGridSize = 21;
    private modelChannels = 11;
    private modelActionDim = 20;
    private inFlight = false;
    private lastOutput: Float32Array | null = null;
    private logCount = 0;
    private readonly maxLogs = 200;

    async init(modelPath: string = '/models/checkpoint_u200.onnx') {
        try {
            // Point ONNX Runtime to the CDN or a specific path for WebAssembly files
            // to avoid Vite catching the .wasm request and returning index.html
            ort.env.wasm.wasmPaths = 'https://cdn.jsdelivr.net/npm/onnxruntime-web/dist/';
            
            // Use WebGL as a primary backend to avoid WASM path issues, 
            // falling back to WASM for consistency.
            this.session = await ort.InferenceSession.create(modelPath, {
                executionProviders: ['webgl', 'wasm'] 
            });

            // Resolve model input shape dynamically when available.
            try {
                if (this.session.inputNames.length > 0) {
                    const inputName = this.session.inputNames[0];
                    const inputMetadata = this.session.inputMetadata as any;
                    const meta = inputMetadata?.[inputName];
                    const dims = meta?.dimensions ?? [];
                    const ch = Number(dims[1]);
                    const h = Number(dims[2]);
                    const w = Number(dims[3]);
                    if (Number.isFinite(ch) && ch > 0) this.modelChannels = ch;
                    if (Number.isFinite(h) && h > 0 && Number.isFinite(w) && w > 0 && h === w) {
                        this.modelGridSize = h;
                    }
                }

                if (this.session.outputNames.length > 0) {
                    const outputName = this.session.outputNames[0];
                    const outputMeta = (this.session.outputMetadata as any)?.[outputName];
                    const outDims = outputMeta?.dimensions ?? [];
                    const actionDim = Number(outDims[1]);
                    if (Number.isFinite(actionDim) && actionDim > 0) {
                        this.modelActionDim = actionDim;
                    }
                }
            } catch {
                // Keep defaults when metadata is unavailable.
            }

            console.log('RL Model loaded successfully');
        } catch (e) {
            console.error('Failed to load RL model:', e);
            this.session = null;
            throw e;
        }
    }

    isReady(): boolean {
        return this.session !== null;
    }

    getModelSpec(): { channels: number; gridSize: number; actionDim: number } {
        return {
            channels: this.modelChannels,
            gridSize: this.modelGridSize,
            actionDim: this.modelActionDim,
        };
    }

    async getActionProbabilities(observation: Float32Array): Promise<Float32Array | null> {
        if (!this.session) return null;
        if (this.inFlight) {
            return this.lastOutput;
        }

        try {
            this.inFlight = true;
            const expected = this.modelChannels * this.modelGridSize * this.modelGridSize;
            if (observation.length !== expected) {
                console.warn(`RL input length mismatch. expected=${expected}, got=${observation.length}`);
                return null;
            }

            const inputName = this.session.inputNames[0];
            const tensor = new ort.Tensor('float32', observation, [1, this.modelChannels, this.modelGridSize, this.modelGridSize]);
            const results = await this.session.run({ [inputName]: tensor });
            const outputName = this.session.outputNames[0];
            const outputTensor = results[outputName];
            if (!outputTensor || !outputTensor.data) {
                return null;
            }

            const output = outputTensor.data as Float32Array;
            this.lastOutput = output;

            return output;
        } catch (e) {
            console.error('Inference error:', e);
            return null;
        } finally {
            this.inFlight = false;
        }
    }

    async getAction(observation: Float32Array): Promise<number> {
        const output = await this.getActionProbabilities(observation);
        if (!output) return -1;

            // Argmax
            let maxIdx = 0;
            let maxVal = output[0];
            for (let i = 1; i < output.length; i++) {
                if (output[i] > maxVal) {
                    maxVal = output[i];
                    maxIdx = i;
                }
            }

            // Throttled logging: show argmax and top-3 probabilities for debugging
            if (this.logCount < this.maxLogs) {
                try {
                    const probs = Array.from(output as Float32Array);
                    const top = probs
                        .map((p, i) => ({ i, p }))
                        .sort((a, b) => b.p - a.p)
                        .slice(0, 3)
                        .map(x => `${x.i}:${x.p.toFixed(3)}`)
                        .join(', ');
                    console.log(`RLInference: argmax=${maxIdx} val=${maxVal.toFixed(3)} top3=[${top}]`);
                } catch (e) {
                    // ignore logging errors
                }
                this.logCount++;
            }

            return maxIdx;
    }

    /**
     * Helper to build observation from game state.
     * Maps the current game grid to the model's fixed 21x21 input.
     */
    buildObservation(
        sourceWidth: number,
        sourceHeight: number,
        walls: Set<string>,
        pacmanPos: { x: number, y: number },
        traps: Set<string>,
        ghostPositions: { x: number, y: number }[],
        visitedMap: number[][],
        ghostPhasingFlags: boolean[] = [],
        ghostTeleportCooldowns: number[] = [],
        ghostTeleportCooldownMax: number = 1
    ): Float32Array {
        const g = this.modelGridSize;
        const c = this.modelChannels;
        const obs = new Float32Array(c * g * g);
        const stride = g * g;

        const mapX = (x: number) => Math.max(0, Math.min(g - 1, Math.floor((x / Math.max(1, sourceWidth)) * g)));
        const mapY = (y: number) => Math.max(0, Math.min(g - 1, Math.floor((y / Math.max(1, sourceHeight)) * g)));

        const getIdx = (c: number, x: number, y: number) => c * stride + y * g + x;

        // Channel 0: Walls
        walls.forEach(coord => {
            const [x, y] = coord.split(',').map(Number);
            if (x >= 0 && x < sourceWidth && y >= 0 && y < sourceHeight) {
                obs[getIdx(0, mapX(x), mapY(y))] = 1.0;
            }
        });

        // Channel 1: Pacman
        if (c > 1 && pacmanPos.x >= 0 && pacmanPos.x < sourceWidth && pacmanPos.y >= 0 && pacmanPos.y < sourceHeight) {
            obs[getIdx(1, mapX(pacmanPos.x), mapY(pacmanPos.y))] = 1.0;
        }

        // Channel 2: Traps
        traps.forEach(coord => {
            const [x, y] = coord.split(',').map(Number);
            if (c > 2 && x >= 0 && x < sourceWidth && y >= 0 && y < sourceHeight) {
                obs[getIdx(2, mapX(x), mapY(y))] = 1.0;
            }
        });

        // Channel 3-6: Individual Ghost positions (up to 4)
        ghostPositions.slice(0, 4).forEach((gp, i) => {
            if (c > 3 + i && gp.x >= 0 && gp.x < sourceWidth && gp.y >= 0 && gp.y < sourceHeight) {
                obs[getIdx(3 + i, mapX(gp.x), mapY(gp.y))] = 1.0;
            }
        });

        // Channel 7: All Ghost positions (compact)
        ghostPositions.forEach(gp => {
            if (c > 7 && gp.x >= 0 && gp.x < sourceWidth && gp.y >= 0 && gp.y < sourceHeight) {
                obs[getIdx(7, mapX(gp.x), mapY(gp.y))] = 1.0;
            }
        });

        // Channel 8: Visited heat map
        if (c > 8) {
            for (let sy = 0; sy < sourceHeight; sy++) {
                for (let sx = 0; sx < sourceWidth; sx++) {
                    const v = visitedMap[sy]?.[sx] ?? 0;
                    const mx = mapX(sx);
                    const my = mapY(sy);
                    obs[getIdx(8, mx, my)] = Math.max(obs[getIdx(8, mx, my)], v);
                }
            }
        }

        // Channel 9: Ghost phasing state at ghost positions
        if (c > 9) {
            ghostPositions.slice(0, 4).forEach((gp, i) => {
                if ((ghostPhasingFlags[i] ?? false) && gp.x >= 0 && gp.x < sourceWidth && gp.y >= 0 && gp.y < sourceHeight) {
                    obs[getIdx(9, mapX(gp.x), mapY(gp.y))] = 1.0;
                }
            });
        }

        // Channel 10: Normalized ghost teleport cooldown at ghost positions
        if (c > 10) {
            const denom = Math.max(1, ghostTeleportCooldownMax);
            ghostPositions.slice(0, 4).forEach((gp, i) => {
                const cd = ghostTeleportCooldowns[i] ?? 0;
                if (gp.x >= 0 && gp.x < sourceWidth && gp.y >= 0 && gp.y < sourceHeight) {
                    obs[getIdx(10, mapX(gp.x), mapY(gp.y))] = Math.max(0, Math.min(1, cd / denom));
                }
            });
        }

        return obs;
    }
}
