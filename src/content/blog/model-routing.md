---
title: "Choosing the right model for each task"
date: 2026-10-08
summary: "No single model suits every step of a pipeline; routing lets each task go to the one that fits it."
---

It is tempting to pick one capable model and send everything to it. It is simple, and for a first prototype it is often fine. A working pipeline is different: it contains many small jobs with different needs, and treating them all the same wastes time and money on some while underserving others.

Routing is the practice of deciding, task by task, which model should do the work.

## Start with the type of task

Look at what each step is actually asked to do. Tagging an incoming message is a short classification job. Drafting a reply to a customer needs tone and care. Reading a long agreement and pulling out obligations needs room to hold the whole document and attention to detail.

These are not the same problem. Grouping your steps into a few task types is usually enough to make sensible routing rules. You do not need a rule for every case on the first day.

## Context length decides more than people expect

Some tasks only fit a model that can read a lot at once. If a document has to be split because it does not fit, the model may miss how a clause near the end changes one near the start. Route long material to a model that can take it whole, and keep short requests away from it.

The same applies to agent hand-offs. Passing the whole history to every step is rarely needed. Passing the relevant part keeps requests small and leaves more choice about which model can serve them.

## Latency matters where someone is waiting

A background job that summarises yesterday's conversations can take its time. A step in a live exchange cannot. For the waiting cases, a smaller and quicker model that does the narrow job well is often the better choice than a large one that does it slightly better and much later.

It helps to write this down per step: is a person waiting on this, or not?

## Private data sets hard limits

Some information should not leave your own environment. That is not a quality question, and no score changes it. Route those tasks to a private model and make the rule explicit, so nobody has to remember it at the moment of building a pipeline. A routing rule that is written down can be reviewed. A habit cannot.

## Plan the fallback

Models are services, and services have bad days. Decide in advance what happens when the preferred model is unavailable or returns an error. A fallback to a second model keeps the pipeline moving. For private tasks, the right fallback may be to wait and tell a person, rather than send the data somewhere it should not go.

## Keep the rules visible

Routing only helps if the team can see and change it. Rules buried in code drift out of date, and nobody is sure why a task goes where it goes. Keep them in one place, record which model handled each action, and revisit them when your tasks change.

That record is part of the audit trail. The [documentation](/docs) shows a pipeline with a routing rule, and the [security page](/security) explains how actions are traced and checked.
