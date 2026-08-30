export const EngineRuntimeLoop = {
  run: (state, registry, resolver, phaseCoordinator) => {
    while (state.phase !== "SHUTDOWN") {
      const pending = registry.queue.next(state.phase);
      if (pending) {
        const mod = resolver.resolve(pending.capability);
        mod.execute(pending.action, pending.payload);
      }
      phaseCoordinator.run(state.phase, registry.phaseMap, registry.workflows);
    }
  }
};
