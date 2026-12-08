using System;
using System.Collections.Generic;

namespace Sandbox.Character
{
    /// <summary>
    /// Luna has no UnityEngine.Pool: a minimal stack pool with the same surface CharacterSystem uses
    /// (Get / Release / Clear / CountInactive, create/get/release/destroy callbacks, maxSize).
    /// </summary>
    public sealed class ObjectPool<T> where T : class
    {
        private readonly Stack<T> _stack;
        private readonly Func<T> _create;
        private readonly Action<T> _onGet;
        private readonly Action<T> _onRelease;
        private readonly Action<T> _onDestroy;
        private readonly bool _collectionCheck;
        private readonly int _maxSize;

        public ObjectPool(Func<T> createFunc, Action<T> actionOnGet = null, Action<T> actionOnRelease = null,
            Action<T> actionOnDestroy = null, bool collectionCheck = true, int defaultCapacity = 10, int maxSize = 10000)
        {
            if (createFunc == null) throw new ArgumentNullException("createFunc");
            this._stack = new Stack<T>(defaultCapacity);
            this._create = createFunc;
            this._onGet = actionOnGet;
            this._onRelease = actionOnRelease;
            this._onDestroy = actionOnDestroy;
            this._collectionCheck = collectionCheck;
            this._maxSize = maxSize;
        }

        public int CountInactive { get { return this._stack.Count; } }

        public T Get()
        {
            T item = this._stack.Count == 0 ? this._create() : this._stack.Pop();
            if (this._onGet != null) this._onGet(item);
            return item;
        }

        public void Release(T item)
        {
            if (this._collectionCheck && this._stack.Count > 0 && this._stack.Contains(item))
                throw new InvalidOperationException("Trying to release an object that has already been released to the pool.");
            if (this._onRelease != null) this._onRelease(item);
            if (this._stack.Count < this._maxSize) this._stack.Push(item);
            else if (this._onDestroy != null) this._onDestroy(item);
        }

        public void Clear()
        {
            if (this._onDestroy != null)
                foreach (T item in this._stack) this._onDestroy(item);
            this._stack.Clear();
        }
    }
}
