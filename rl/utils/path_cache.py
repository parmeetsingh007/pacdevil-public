"""
LRU cache for pathfinding results.
"""
from collections import deque
from typing import Any, Dict, Hashable, Optional


class PathCache:
    def __init__(self, max_size: int = 10000):
        self._cache: Dict[Hashable, Any] = {}
        self._max_size = max_size
        self._access_order: deque = deque()

    def get(self, key: Hashable) -> Optional[Any]:
        if key in self._cache:
            try:
                self._access_order.remove(key)
            except ValueError:
                pass
            self._access_order.append(key)
            return self._cache[key]
        return None

    def put(self, key: Hashable, value: Any) -> None:
        if key in self._cache:
            try:
                self._access_order.remove(key)
            except ValueError:
                pass
            self._access_order.append(key)
            self._cache[key] = value
            return

        if len(self._cache) >= self._max_size:
            oldest_key = self._access_order.popleft()
            del self._cache[oldest_key]

        self._cache[key] = value
        self._access_order.append(key)

    def clear(self) -> None:
        self._cache.clear()
        self._access_order.clear()

    def __len__(self) -> int:
        return len(self._cache)

    def __contains__(self, key: Hashable) -> bool:
        return key in self._cache
