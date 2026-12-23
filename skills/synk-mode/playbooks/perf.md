# Perf Playbook

1. If given traces/profiles, diagnose the bottleneck first without editing code.
2. Otherwise lock a realistic workload, target metric, and baseline measurement.
3. Change one variable at a time; keep only measured wins and revert regressions.
4. Verify the final number wasn't distorted by caching, warmups, or narrower scope.
