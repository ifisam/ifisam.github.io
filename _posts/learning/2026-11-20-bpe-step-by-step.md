---
title: "Byte-pair encoding, step by step"
summary: "How BPE builds a vocabulary by merging frequent character pairs, with a short Python version you can run."
tags: [tokenization, python]
---

Byte-pair encoding (BPE) is how many language models split text into tokens. It starts from single characters and keeps merging the pair of symbols that appears most often, until the vocabulary is big enough.

## The idea

Take a tiny corpus where each word has a count: `low` ×5, `lower` ×2, `newest` ×6 and `widest` ×3. Count every pair of neighbouring symbols, weighted by how often the word occurs, and merge the most frequent pair into one new symbol. Repeat.

## In Python

```python
from collections import Counter

def merge_step(words):
    pairs = Counter()
    for word, freq in words.items():
        for a, b in zip(word, word[1:]):
            pairs[a, b] += freq
    best = max(pairs, key=pairs.get)
    merged = {}
    for word, freq in words.items():
        out, i = [], 0
        while i < len(word):
            if word[i:i + 2] == best:
                out.append(word[i] + word[i + 1])
                i += 2
            else:
                out.append(word[i])
                i += 1
        merged[tuple(out)] = freq
    return best, merged
```

## What happens

| Step | Merged pair | New symbol | Count |
|------|-------------|------------|-------|
| 1    | e + s       | es         | 9     |
| 2    | es + t      | est        | 9     |
| 3    | l + o       | lo         | 7     |
| 4    | lo + w      | low        | 7     |

After four merges, *low* is a single token and *newest* has become n · e · w · est.

> Frequent words end up as one token; rare words are split into pieces the model has already seen.

## Things to remember

- Ties go to the pair seen first, so the order of the corpus can change the merges.
- GPT-2-style tokenizers run BPE on bytes, so any text can be encoded.
- The merge list is the tokenizer: applying the merges in the same order reproduces the same split.
