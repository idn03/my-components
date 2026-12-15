#!/usr/bin/env bash
set -euo pipefail

if [ -z "$NVIDIA_API_KEY" ]; then
  echo "NVIDIA_API_KEY is not configured as a repository Actions secret" >&2
  exit 1
fi
output="recommendations/$RECOMMENDATION_DATE.md"
models=(
  "nvidia/nvidia/nemotron-3.5-super-vl-120b-a12b"
  "nvidia/nvidia/nemotron-3-ultra-550b-a55b"
  "nvidia/poolside/laguna-xs-2.1"
)
for model in "${models[@]}"; do
  git reset --hard HEAD
  git clean -fd
  echo "Trying $model"
  prompt="$(cat .github/prompts/daily-recommendations.md)

Recommendation date: $RECOMMENDATION_DATE
Required output file: $output
Reviewer preference data (JSON): $(cat "$RUNNER_TEMP/recommendation-feedback.json")"
  if timeout 12m opencode run --auto --model "$model" "$prompt"; then
    if [ -s "$output" ]; then
      exit 0
    fi
    echo "$model did not create $output; trying the next model"
  else
    echo "$model failed; trying the next model"
  fi
done
echo "No model produced the recommendation file" >&2
exit 1
