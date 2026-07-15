---
slug: "ai-gle-is-making-us-slow-from-poker-to-rpgs"
title: "AI-gle is making us slow. From Poker to RPGs"
date: "2026-07-14"
tags: ["ai", "agile", "workflow", "productivity", "software-development"]
excerpt: "Agile ceremonies were designed to manage human developers, but in the era of agentic workflows, our primary bottleneck isn't execution—it's focus. Here is why sprints, story points, and synchronous meetings are actively slowing us down."
---

## A Daily Focus Struggle

> TL;DR. Read the manifesto, we will agree

My manager has recently asked me to refactor our automation framework, and I have had a bone to pick with the framework for a while, tons of ideas have come to mind about what things we should change and now it's a golden opportunity to do so, I've got Claude and Unlimited Tokens (for now...), what could go wrong?

![Teams Meeting Starts|sm|center](/blog/aigle-is-making-slow/teams_meeting_starts.png)

30 minutes in, and I am already feeling sluggish. I should get a coffee. Ok, quick power snack, I am more than ready to go, next meeting is in 1 hour, nothing could go wrong now!

![Unread Outlook Emails|sm|center](/blog/aigle-is-making-slow/outlook_notifications.png)

Right, right. I've got a delayed training, Prod is on fire, people are asking questions, PR Approval here, PR Approval there, and there's 10 more meetings planned. With that out of the way is time for, that next meeting that I noticed an hour ago.

> Just another day at the office (home office?)

The reality is that the majority of developers don't get uninterrupted time, there's plenty that goes by for a job that deals on digital products, especially when they tend to break more often than we wish for (*Github cough cough*)

## What does this have to do with Agile?

The point I was trying to make is about **continuity**, and **focus**. I took a course not too long ago that allowed me the opportunity to chat with [John Kim](https://www.youtube.com/@JohnKimLife) (Meta Staff Dev). During the session he was explaining how his workflow involved having his CLI spanning multiple Claude Codes, but he also shared that majority of the time he would be mostly concerned about one, and the reason is because of context, time, and above all **FOCUS**.

Funny enough, I was thinking a lot about this, as I was working on the automation refactoring, I was just well, staring at a console, but this was not the only console I had up and running, there's this feature I've been dying to implement that I believe has a lot of value for our customer, but getting the required capacity to work on it is a nightmare, so with me being now back to IC I took a shot at getting it done, but one question I had while doing so was, "How many story points is this?".

Reality is that I really do not know, if you were to ask me to do it, the automation task would be GIGANTIC, a year-long project for an individual, and still a year-long for two. Nonetheless, realisticially I already had a working demo of my new architecture for the cost of a few lattes, and about 12 hours of Claude running. In real life it took me 3~4 days, mostly because I was also working on other things (Reports, Discussion, Meetings, etc.). So, what if I was only focused on this? What if Teams beeping was just an annoyance and a hindrance to my progression? Realistically I could have done it faster, but I am only 1 person, **ONE DEV**.

### Thesis 1 - Meetings are no longer required

This is something that always bothered me, "Do I need to wait until SCRUM to communicate a blocker?", if you say yes, you should reconsider. With Copilot and Claude running in the background, "How long is this going to take?", so tell me, what kind of scientific mathematical theorem you use to say in front of everyone "It should be done tomorrow?", I need to know. For real, I need to know. So, what's the value of the daily standup?

Grooming? For real, I just said that a project that could take me so long is already in POC level just from running for 12 hours. What value are my points? TBH, they are a joke. An annoyance that I need to put in JIRA because if not I cannot move the item from DRAFT to READY, another time sink when I need to figure out if a dropdown needs `YES/NO`.

Planning? Well, this one we might need, is a good idea to assign items to developers, but I do have a counter offer. In 2024, I had the opportunity to discuss with a Principal Developer from Reddit (this is prior to AI taking over, it was almost there), and I wanted to know about their process, what they told me is that they just work from a brief. Meaning, a PM comes around and hands them a brief, this is the work we want done, then is just them, the brief, and getting it done. With Agentic Workflow, this is now more important than ever, our focus should be Outcomes, not Output.

### Thesis 2 - How to Code vs What to Expect

When you manually type everything, every loop, every function, every variable, estimation makes sense, you had an idea of what next to get done, you don't code in the dark, you know the code, you know what happens when you touch it, it all falls together in your head, now you are turning it into a reality, yet, you get tired, you need coffee, you need time to stretch (sitting is worse than smoking...). But AI? AI doesn't get tired, it just gets hungry (money), yet it can do the work in a fraction of the time, when working with AI you are a guide, the Sherpa. 

You go and you tell AI to utilize certain tables, to use certain data types, the code is here or there, the feature works this way, when you touch this don't do that, I want it to be colored corn-flower blue, etc. This is what people call the harness. 

This breaks the fundamentals of SCRUM, the deterministic factory. Agile assumes a linear, and predictable path. Write a ticket, refine it, set an expectation, measure it, and execute. But agents need a lot less to operate, in addition, you often end up staring at the monitor begging it is not stuck in an environmental loop for the next hour or so. On top of this, is it even going to do the right thing? I know some people blame it on the spec but even specs don't fully protect you from slob (*Microslob cough cough*)

### Thesis 3 - Talking about Specs

Well, with Specs being the buzzword right now, Agile is not happy. Agile had this freedom spirit, it wanted to leave the implementation to the developer, identify your inner beast, and implement it. Specs on the other hand try to take away some of this obfuscation, you need strict markdown files, blueprints, parameters, rules, etc.

Think about Agile's mantra: "Working software over comprehensive documentation". Ehhh, you hated Waterfall, and the machine has proven that Waterfall was always right (I might be biased, I do like Waterfall better...). Truth is, AI doesn't care about Sprint Goals, nor vibes, nor poorly written requirements. They are relentless machines, you give them direction, and they will try their best to get there (often making a ton of mistakes...)

> So, what is the Spec? The Spec is quite literally the code now

Agile hates that the iteration doesn't happen midsprint, it can now happen at any time, when the terminal asks you a question and you need to answer there and then, having to create a meeting to ask people when everyone's calendar looks like minesweeper is the real performance killer. We cannot be talking requirements, we need to talk Outcomes. Let AI get that EPIC done before you even finish your coffee.

### Thesis 4 - What is Outcome vs Output?

Agile measures story points, completion of sprints, velocity - this is all Output. Outcome is the business impact, the completion of a feature, and how customers are using it. What we just built, did it actually make us a better product? With AI, organizations are shipping like mad code factories, but no one wants a button that makes a cow sound whenever you click on it, value has to be reconsidered, where are we burning tokens? and what for? The output was already taken care of by the AI, give it 3 items to close, and it will close 3 items.

Reddit understood this way back, as I mentioned previously, by having that conversation, it made me realize how much is lost whenever we have to play skip the rope with red-tape, it takes too long, it's often messy, and it can lead to a lot of delays. Who here hasn't been on a meeting while working on an email, a 3 other chats?! Is this really a valuable meeting, or a ceremony?

Reality is that shipping tickets has never been easier, unless your build is a gigantic nightmare (you know, I know, we all know), or maybe the codebase size on your hard-drive (you know, I know, we all know), or perhaps being able to have the pipeline analyze your code within minutes of your draft being ready (you know, I know, we all know). Yeah...

Reality is that sprints exist to try to generate predictability, but with AI that concept is out the door, it can take as little or as long as the output is not total garbage (yes, review the code). When the goal we set is holistic, or vague, reality is that is going to take what it takes, but when better goals are set, problems come and go much faster, the outcome is the goal, not the metric of the output.

## Conclusion

Yes, we have reached the end of my rant... analysis. I've heard a lot that I only complain, but here's the deal, in reality I love debates, I love working in teams, I love having the opportunity to discuss all of these with others, and coming up with something that can shift everything, it can modernize, it can reinvent possibilities, and bring us forward. I didn't watch the world cup, but I loved the Norway team precisely because there was no `I` in team, until on the last game ego/jealousy/pretension made them lose.

So, let's recap, Agile's purpose was to coordinate large groups of people so that work was coordinated, and no one stepped onto each other's toes. But AI kind of takes that away, on an AI centric space, the group are the agents, and the coordinator is the developer. You manage your agents not stepping onto each other, and you only need a couple words to ensure this (`Don't make mistakes`). Autonomy is the new norm.

AI Organizations are moving fast, they are not looking at JIRA, nor their perfectly estimated tickets, but the ones spitting out value (performance enhancements, features, optimization, quality). With code generation being practically free (for now...) the real currency left is `FOCUS`

> See you, Space Cowboy...