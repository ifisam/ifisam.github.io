---
title: "Transformers and attention, the simple version"
summary: "How every word gets to look at every other word: queries, keys, values and the one formula behind modern LLMs."
tags: [transformers, attention, llm]
---

Almost every large language model today is a transformer. Here is how it works, without the maths getting in the way first.

## The problem

Take the sentence *“The animal didn’t cross the street because it was too tired.”* What does *it* mean? You know it is the animal, because you looked back at the other words. Older models (RNNs) read one word at a time and had to squeeze everything they had read into a single memory, so long-distance links like this got lost. Transformers let every word look at every other word directly. That “looking” is called **attention**.

## Step by step

1. **Tokens.** The text is split into tokens (see my post on [byte-pair encoding]({% post_url learning/2026-11-20-bpe-step-by-step %})).
2. **Embeddings.** Each token becomes a vector, a list of numbers that stands for its meaning. A **positional encoding** is added, because attention by itself does not know word order.
3. **Query, key, value.** From each vector the model makes three new ones. The **query** asks “what am I looking for?”, the **key** says “what do I contain?”, and the **value** is “what I will pass on if you pick me”.
4. **Scores.** Every query is compared with every key (a dot product). Similar pairs get high scores: *it* scores high with *animal*.
5. **Softmax.** The scores are turned into weights that add up to 1.
6. **Mix.** Each word’s new vector is the weighted sum of all the values. Now *it* carries a bit of *animal* inside it.

## The one formula

All six steps fit in one line from the paper:

```
Attention(Q, K, V) = softmax(Q · Kᵀ / √d_k) · V
```

Dividing by √d<sub>k</sub> (the size of the key vectors) keeps the scores from getting so large that softmax puts all the weight on a single word.

## Many heads, many layers

- **Multi-head attention:** the model runs several attentions side by side, so one head can track grammar while another tracks who “it” is. The original model used 8 heads.
- **Feed-forward layer:** after attention, each token goes through a small neural network on its own.
- **Stacking:** attention plus feed-forward make one block. Stack many blocks, and the model builds richer and richer meaning.
- **Next token:** in a GPT-style model, a **mask** stops each word from looking at the words after it, and the last layer predicts the next token.

> Attention is just a smart, learned weighted average: every word decides how much to listen to every other word.

## Go further

- **The paper:** [Attention Is All You Need](https://arxiv.org/abs/1706.03762), Vaswani et al., 2017.
- **See it in 3D:** [LLM Visualization](https://bbycroft.net/llm) by Brendan Bycroft walks through every step of a small GPT, right in your browser.
