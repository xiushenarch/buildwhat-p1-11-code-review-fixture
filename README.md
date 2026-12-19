# BuildWhat P1-11 code review controlled fixture

Safe-to-delete controlled repository used to verify a real GitHub PR closed loop:
pull_request webhook -> signature/replay verification -> PR review orchestration ->
Check Run writeback -> inline review comments -> incremental commit-range review.

The code is intentionally seeded with unsafe `eval()` usage in the feature branch
so the deterministic fixture reviewer reports findings; do not use this code.
