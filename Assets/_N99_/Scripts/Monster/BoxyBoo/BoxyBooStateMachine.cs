using System;
using System.Collections.Generic;

namespace Sandbox.Monster
{
    /// <summary>One state of a <see cref="BoxyBooStateMachine{TContext}"/>: entered, ticked once per physics step,
    /// left.</summary>
    public abstract class BoxyBooState<TContext>
    {
        protected TContext Context { get; private set; }

        protected BoxyBooStateMachine<TContext> Machine { get; private set; }

        internal void Attach(TContext context, BoxyBooStateMachine<TContext> machine)
        {
            this.Context = context;
            this.Machine = machine;
        }

        public virtual void Enter()
        {
        }

        public virtual void Exit()
        {
        }

        public virtual void Tick(float dt)
        {
        }
    }

    /// <summary>The reference's small state machine: one instance of each state, looked up by type.</summary>
    public sealed class BoxyBooStateMachine<TContext>
    {
        private readonly Dictionary<Type, BoxyBooState<TContext>> _states = new Dictionary<Type, BoxyBooState<TContext>>();
        private readonly TContext _context;

        public BoxyBooStateMachine(TContext context)
        {
            this._context = context;
        }

        public BoxyBooState<TContext> Current { get; private set; }

        public BoxyBooStateMachine<TContext> Add(BoxyBooState<TContext> state)
        {
            state.Attach(this._context, this);
            this._states[state.GetType()] = state;
            return this;
        }

        public TState Get<TState>() where TState : BoxyBooState<TContext>
        {
            return (TState)this._states[typeof(TState)];
        }

        public bool Has<TState>() where TState : BoxyBooState<TContext>
        {
            return this._states.ContainsKey(typeof(TState));
        }

        public void Set<TState>() where TState : BoxyBooState<TContext>
        {
            BoxyBooState<TContext> next = this._states[typeof(TState)];
            if (ReferenceEquals(next, this.Current)) return;

            this.Current?.Exit();
            this.Current = next;
            this.Current.Enter();
        }

        public bool IsIn<TState>() where TState : BoxyBooState<TContext>
        {
            return this.Current is TState;
        }

        public void Tick(float dt)
        {
            this.Current?.Tick(dt);
        }
    }
}
