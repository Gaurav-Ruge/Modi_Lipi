"""
Error Analysis Module.

Provides character-level diff analysis between reference and
recognized text. Supports identification of error types:
    - Substitution
    - Insertion
    - Deletion

Future error categories (require evidence to apply):
    - Visually similar characters
    - Faded strokes
    - Noise artifacts
    - Skew distortion
    - Connected characters
    - Handwriting variation
    - Low resolution

These categories are presented as analysis labels only when
supported by evidence from the preprocessing or recognition stage.
"""

from typing import Any, Dict, List


def compute_character_diff(reference: str, hypothesis: str) -> List[Dict[str, Any]]:
    """
    Compute character-level alignment between reference and hypothesis.

    Uses dynamic programming (edit distance alignment) to produce
    a sequence of operations: match, substitution, insertion, deletion.

    Args:
        reference: Ground-truth text.
        hypothesis: Recognized text.

    Returns:
        List of alignment operations, each containing:
            - type: "match", "substitution", "insertion", "deletion"
            - ref_char: Character from reference (None for insertions)
            - hyp_char: Character from hypothesis (None for deletions)
    """
    ref = list(reference)
    hyp = list(hypothesis)
    n = len(ref)
    m = len(hyp)

    # Build DP table
    dp = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(n + 1):
        dp[i][0] = i
    for j in range(m + 1):
        dp[0][j] = j

    for i in range(1, n + 1):
        for j in range(1, m + 1):
            if ref[i - 1] == hyp[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(
                    dp[i - 1][j],
                    dp[i][j - 1],
                    dp[i - 1][j - 1],
                )

    # Backtrace to find alignment
    alignment = []
    i, j = n, m
    while i > 0 or j > 0:
        if i > 0 and j > 0 and ref[i - 1] == hyp[j - 1]:
            alignment.append({
                "type": "match",
                "ref_char": ref[i - 1],
                "hyp_char": hyp[j - 1],
            })
            i -= 1
            j -= 1
        elif i > 0 and j > 0 and dp[i][j] == dp[i - 1][j - 1] + 1:
            alignment.append({
                "type": "substitution",
                "ref_char": ref[i - 1],
                "hyp_char": hyp[j - 1],
            })
            i -= 1
            j -= 1
        elif j > 0 and dp[i][j] == dp[i][j - 1] + 1:
            alignment.append({
                "type": "insertion",
                "ref_char": None,
                "hyp_char": hyp[j - 1],
            })
            j -= 1
        elif i > 0 and dp[i][j] == dp[i - 1][j] + 1:
            alignment.append({
                "type": "deletion",
                "ref_char": ref[i - 1],
                "hyp_char": None,
            })
            i -= 1
        else:
            break

    alignment.reverse()
    return alignment


def summarize_errors(alignment: List[Dict[str, Any]]) -> Dict[str, Any]:
    """
    Summarize error statistics from alignment.

    Args:
        alignment: List of alignment operations from compute_character_diff.

    Returns:
        Summary with counts and percentages.
    """
    total = len(alignment)
    counts = {
        "match": 0,
        "substitution": 0,
        "insertion": 0,
        "deletion": 0,
    }

    for op in alignment:
        counts[op["type"]] += 1

    return {
        "total_operations": total,
        "matches": counts["match"],
        "substitutions": counts["substitution"],
        "insertions": counts["insertion"],
        "deletions": counts["deletion"],
        "error_rate": (
            (counts["substitution"] + counts["insertion"] + counts["deletion"])
            / total if total > 0 else 0.0
        ),
    }


# Future error categories — applied only when supported by evidence
ERROR_CATEGORIES = [
    {
        "id": "similar_chars",
        "label": "Visually Similar Characters",
        "description": "Characters misrecognized due to visual similarity in Modi script.",
    },
    {
        "id": "faded_strokes",
        "label": "Faded Strokes",
        "description": "Errors caused by faded or incomplete character strokes.",
    },
    {
        "id": "noise",
        "label": "Noise Artifacts",
        "description": "Errors caused by document noise, stains, or degradation.",
    },
    {
        "id": "skew",
        "label": "Skew Distortion",
        "description": "Errors caused by document skew or rotation.",
    },
    {
        "id": "connected",
        "label": "Connected Characters",
        "description": "Errors from characters joined due to cursive Modi writing.",
    },
    {
        "id": "handwriting",
        "label": "Handwriting Variation",
        "description": "Errors from diverse handwriting styles.",
    },
    {
        "id": "low_resolution",
        "label": "Low Resolution",
        "description": "Errors from low image resolution or poor digitization.",
    },
]
