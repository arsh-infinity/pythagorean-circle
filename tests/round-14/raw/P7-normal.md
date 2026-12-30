# P7: Micron

I read the README, the language specification and the repository listing. I did not build the compiler or run the examples, and only checked that the textbook link works.

## Most important

1. **The specification contradicts itself on basic arithmetic.** A language aimed at kernels can't afford this, and language enthusiasts will find it quickly.
   - **Overflow.** One paragraph says an overflowing integer result "is truncated to this type by taking the appropriate number of low-order bits". A note shortly after says the behaviour "is undefined" and the result of `MAX(INT32)+1` "could be MIN(INT32) or anything else". Those are opposite promises. Which one may a compiler rely on?
   - **Division.** The text says `DIV` rounds towards zero and gives (-7) DIV 2 = -3. The example table beneath it gives -5 DIV 3 = -2 and -5 MOD 3 = 1, which is the older floor-division behaviour. Under the stated rule they should be -1 and -2.

   There are also TODO notes left in the levels section. Fix these before inviting readers.

2. **The post never addresses memory safety.** In a discussion of new systems languages, the first question will be why not Rust, and the second why not Zig. The specification makes returning a pointer to a local variable undefined behaviour and has no overflow checks. That may be a fair trade for simplicity, but say it openly: "Micron is not memory-safe; it offers stricter typing and visible module levels instead". Otherwise "a practical alternative to C" will be judged on what it lacks.

3. **The central feature is claimed a little too strongly.** "A kernel module declared at level 1 cannot accidentally acquire a dependency on heap allocation through an import" holds for Micron modules. But level 1 also allows external C procedures, and those can allocate. State the limit: the guarantee covers Micron imports, not foreign code. Also explain what stops a callback registered by a higher-level module from bringing allocation back in; the specification describes that pattern itself.

4. **"With the Power of C" has no numbers behind it.** The post says native code generation favours simplicity over optimisation, and the README calls the native backends mostly stack-based and expects bugs. So how much slower is it than C at -O0 and -O2? You already have ports of the Are-we-fast-yet benchmarks. Publish results for the native backend, the C backend and plain C.

## Unclear

- **What works today.** The post says "compiler, interpreter and IDE" are working and also that native backends and tooling are in progress. Give a table: target, status, tested on, recommended or not. The README's only ready-made compiler is for Linux x86_64. Say so.
- **Which backend should a newcomer use?** There is also a C99 generator, which the post doesn't mention. For many readers it is the most practical route: portable and optimised by an existing compiler. It deserves a sentence.
- **"Direct calls to C without wrappers."** The examples declare each C function by hand. That is an ordinary foreign declaration. Can it read C headers, and how does it handle macros, variadic functions, struct layout and callbacks? The specification says Micron itself has no variadic parameters. How would someone call `printf`?
- **Why six levels?** Show one short example where the compiler rejects a bad import, with the actual error message. That would explain the idea faster than the current paragraph.
- **Level names.** The post jumps from "neither stack nor heap" to "garbage-collected objects". List the six in one line each.

## Adoption concerns

- **One author.** Say how many people use or contribute to it, and what happens if you stop. A 30-year career is good background but not a continuity plan.
- **Licence.** The compiler is GPL 2 or 3, with the runtime libraries also under MPL or LGPL. Companies will ask what this means for programs they compile. For embedded or static linking, LGPL obligations worry people. Give a plain answer in the README.
- **Build.** The build instructions involve downloading three repositories, renaming directories and compiling a build tool first. Provide one script, plus binaries for Windows and macOS.
- **Downloads over plain HTTP.** The compiler archives and the book are linked with `http://`. For a compiler binary, use HTTPS and publish checksums.
- **Tests.** There is a `testcases` directory, but I saw no automated workflow in the repository listing. Show that the tests run for every backend.

## The post itself

- It is dense, and the first concrete reason to care arrives late. Open with a ten-line kernel-level example and the rejected import.
- The history of Oberon+ and Luon is interesting to those who know Oberon. Most readers don't; shorten it and give one sentence explaining what Oberon is.
- "Synthesis of this and my 30 years experience" is a credential, not an argument. Name one lesson from porting those systems that changed the design.
- Fix the errors: "langage", "under­stand" split by a hidden hyphen, "progamming", "declars", "executabl", and the broken README link ending in "Readme.m....". Mistakes like these hurt more when the subject is precision.
- The ported systems are your best evidence. The README says about 130 kSLOC of working Micron code; put that in the post. Say which ports run natively and which only in the interpreter.

## Questions to expect

- How does it differ from Modula-2, Ada or Odin?
- Are array accesses bounds-checked, and at which levels?
- What does an interrupt handler look like in it?
- How does concurrency work? The post doesn't mention atomics or a memory model.
- Is there editor support outside your own IDE?
- Is the language stable, or will code break next year?
