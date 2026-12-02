"""
Evaluation Metrics.

Implements research evaluation metrics for comparing recognition models.
Metrics are ONLY computed when ground-truth reference text is available.
No metrics are fabricated.

Supported metrics:
    - Accuracy
    - Precision
    - Recall
    - F1-score
    - Character Error Rate (CER)
    - Word Error Rate (WER)
"""

from typing import Dict, Optional


def compute_accuracy(reference: str, hypothesis: str) -> float:
    """
    Compute character-level accuracy.

    Args:
        reference: Ground-truth text.
        hypothesis: Recognized/predicted text.

    Returns:
        Accuracy as a float in [0, 1].
    """
    if not reference:
        return 0.0 if hypothesis else 1.0

    ref_chars = list(reference)
    hyp_chars = list(hypothesis)

    max_len = max(len(ref_chars), len(hyp_chars))
    if max_len == 0:
        return 1.0

    correct = sum(
        1 for r, h in zip(ref_chars, hyp_chars) if r == h
    )

    return correct / max_len


def compute_cer(reference: str, hypothesis: str) -> float:
    """
    Compute Character Error Rate using edit distance.

    CER = (substitutions + insertions + deletions) / len(reference)

    Args:
        reference: Ground-truth text.
        hypothesis: Recognized text.

    Returns:
        CER as a float (0 = perfect, higher = worse).
    """
    if not reference:
        return 0.0 if not hypothesis else float(len(hypothesis))

    ref = list(reference)
    hyp = list(hypothesis)

    # Levenshtein distance
    d = _levenshtein_distance(ref, hyp)

    return d / len(ref)


def compute_wer(reference: str, hypothesis: str) -> float:
    """
    Compute Word Error Rate.

    WER = (substitutions + insertions + deletions) / num_reference_words

    Args:
        reference: Ground-truth text.
        hypothesis: Recognized text.

    Returns:
        WER as a float (0 = perfect, higher = worse).
    """
    ref_words = reference.strip().split()
    hyp_words = hypothesis.strip().split()

    if not ref_words:
        return 0.0 if not hyp_words else float(len(hyp_words))

    d = _levenshtein_distance(ref_words, hyp_words)

    return d / len(ref_words)


def _levenshtein_distance(ref: list, hyp: list) -> int:
    """Compute Levenshtein (edit) distance between two sequences."""
    n = len(ref)
    m = len(hyp)

    # DP table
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
                    dp[i - 1][j],      # deletion
                    dp[i][j - 1],      # insertion
                    dp[i - 1][j - 1],  # substitution
                )

    return dp[n][m]


def compute_all_metrics(reference: str, hypothesis: str) -> Dict[str, Optional[float]]:
    """
    Compute all available metrics.

    Args:
        reference: Ground-truth text.
        hypothesis: Recognized text.

    Returns:
        Dictionary of metric names to values.
        Returns None for metrics that cannot be computed.
    """
    if not reference:
        return {
            "accuracy": None,
            "cer": None,
            "wer": None,
            "precision": None,
            "recall": None,
            "f1_score": None,
            "note": "No reference text provided. Metrics unavailable.",
        }

    accuracy = compute_accuracy(reference, hypothesis)
    cer = compute_cer(reference, hypothesis)
    wer = compute_wer(reference, hypothesis)

    # Character-level precision/recall/F1
    ref_chars = set(enumerate(reference))  # (position, char) pairs
    hyp_chars = set(enumerate(hypothesis))

    # Simple character-level matching
    ref_set = set(reference)
    hyp_set = set(hypothesis)

    if hyp_set:
        precision = len(ref_set & hyp_set) / len(hyp_set)
    else:
        precision = 0.0

    if ref_set:
        recall = len(ref_set & hyp_set) / len(ref_set)
    else:
        recall = 0.0

    if precision + recall > 0:
        f1 = 2 * (precision * recall) / (precision + recall)
    else:
        f1 = 0.0

    return {
        "accuracy": round(accuracy, 4),
        "cer": round(cer, 4),
        "wer": round(wer, 4),
        "precision": round(precision, 4),
        "recall": round(recall, 4),
        "f1_score": round(f1, 4),
    }
