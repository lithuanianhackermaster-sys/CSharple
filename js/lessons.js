
// --- 1. Define Core Content (Kid-Friendly) ---

const coreChapters = [
    {
        id: "chapter-1",
        title: "Chapter 1: The Basics",
        lessons: [
            {
                id: "l1-1",
                title: "Hello World",
                steps: [
                    {
                        type: "theory",
                        content: "Welcome to **CSharple**! Let's talk to the computer.\n\nTo make the computer write words on the screen, we give it an instruction.\n\n**Key Symbols:**\n* `()` **Round Brackets**: We put our message inside these.\n* `;` **End Mark**: This tells the computer \"I am finished with this line\". It is like a period `.` in a book.\n\nInstruction: `Console.WriteLine(\"Hello\");`"
                    },
                    {
                        type: "quiz",
                        question: "Which symbol tells the computer the line is finished?",
                        options: [".", ";", "}", ")"],
                        correct: 1,
                        explanation: "The semicolon `;` is the End Mark."
                    },
                    {
                        type: "code",
                        instruction: "Tell the computer to write \"Hello CSharple\".",
                        initial: "Console.WriteLine(______",
                        solution: "Console.WriteLine(\"Hello CSharple\");",
                        fullSolution: "Console.WriteLine(\"Hello CSharple\");",
                        explanation: "Put the text inside the brackets `(\"...\")` and end with `;`.",
                        checkRegex: /Console\.WriteLine\s*\(\s*"Hello CSharple"\s*\)\s*;/
                    }
                ]
            },
            {
                id: "l1-2",
                title: "Boxes (Variables)",
                steps: [
                    {
                        type: "theory",
                        content: "A **Variable** is just a **Box** with a name on it.\n\nWe use the word `var` to make a box. The computer is smart! It looks at what you put in the box to know what kind of box it is.\n\n**Types of Boxes:**\n* `int` (Integer): A box for whole numbers (like 1, 5, 100).\n* `string` (Text): A box for words (like \"Hello\").\n* `bool` (Boolean): A box for Yes/No (True/False).\n\nWhen we use `var`, the computer picks the right type for us!"
                    },
                    {
                        type: "quiz",
                        question: "What type of box holds text?",
                        options: ["int", "bool", "string", "var"],
                        correct: 2, 
                        explanation: "`string` is the fancy word for Text."
                    },
                    {
                        type: "code",
                        instruction: "Make a box named `xp` with the number 50 inside.",
                        initial: "______ xp = 50;",
                        solution: "var xp = 50;",
                        fullSolution: "var xp = 50;",
                        explanation: "Use `var` to make the box.",
                        checkRegex: /var\s+xp\s*=\s*50\s*;/
                    }
                ]
            },
            {
                id: "l1-3",
                title: "Boxes inside Text",
                steps: [
                    {
                        type: "theory",
                        content: "How do we put a Box inside a sentence?\n\nWe use **Curly Brackets** `{}`.\nThink of `{}` as a special hole in the sentence where the box fits.\n\n**Important:** You must put a `$` sign before the quotes to unlock this magic.\n\n`$\"Score: {score}\"`\n\nWithout `$`, the computer won't see the hole."
                    },
                    {
                        type: "quiz",
                        question: "What do the curly brackets {} do?",
                        options: ["They make noise", "They make a list", "They hold a spot for a box", "They end the line"],
                        correct: 2, 
                        explanation: "`{}` is the spot where your box goes."
                    },
                    {
                        type: "code",
                        instruction: "Write \"Level: 5\" using the `level` box.",
                        initial: "var level = 5;\nConsole.WriteLine(______",
                        solution: "$\"Level: {level}\");",
                        fullSolution: "var level = 5;\nConsole.WriteLine($\"Level: {level}\");",
                        explanation: "Start with `$`, then quotes `\"`, then put `{level}` inside.",
                        checkRegex: /Console\.WriteLine\s*\(\s*\$"\s*Level:\s*\{level\}\s*"\s*\)\s*;/
                    }
                ]
            }
        ]
    },
    {
        id: "chapter-2",
        title: "Chapter 2: Making Choices",
        lessons: [
            {
                id: "l2-1",
                title: "If Statements",
                steps: [
                    {
                        type: "theory",
                        content: "Computers can make choices. We call this **Logic**.\n\nWe use the word `if` to ask a question.\n\n**How to write it:**\n1. `if` word.\n2. `( ... )` **The Question**: E.g. `(score > 10)` -> \"Is score bigger than 10?\"\n3. `{ ... }` **The Action**: The code inside here ONLY runs if the answer is Yes.\n\n<div class='visual-container visual-if-true'><div class='gate-anim'><div class='gate-path'></div><div class='gate-door'></div><div class='runner'></div></div></div>"
                    },
                    {
                        type: "quiz",
                        question: "What goes inside the curly brackets { }?",
                        options: ["The question", "The action to do if Yes", "The box name", "The end mark"],
                        correct: 1,
                        explanation: "The `{ }` has the action instructions."
                    },
                    {
                        type: "code",
                        instruction: "Check if `energy` is 100.",
                        initial: "var energy = 100;\nif (______) {\n    Console.WriteLine(\"Full Power!\");\n}",
                        solution: "energy == 100",
                        fullSolution: "var energy = 100;\nif (energy == 100) {\n    Console.WriteLine(\"Full Power!\");\n}",
                        explanation: "Use `==` to ask \"Is it equal?\". Put it inside the `()` brackets.",
                        checkRegex: /if\s*\(\s*energy\s*==\s*100\s*\)/
                    }
                ]
            },
            {
                id: "l2-2",
                title: "Equal vs Double Equal",
                steps: [
                    {
                        type: "theory",
                        content: "This is very important! There are two ways to use the equals sign.\n\n**1. The Giver `=`**\n* `var x = 5;`\n* This **GIVES** the value 5 to the box `x`.\n\n**2. The Asker `==`**\n* `if (x == 5)`\n* This **ASKS** \"Is x equal to 5?\"\n\n**Remember:**\n* One `=` to SET.\n* Two `==` to CHECK."
                    },
                    {
                        type: "quiz",
                        question: "Which symbol do we use to ASK a question?",
                        options: ["=", "==", "===", "!"],
                        correct: 1, 
                        explanation: "We use `==` (Double Equal) to ask if two things are the same."
                    },
                    {
                        type: "code",
                        instruction: "Check if `lives` is equal to 0.",
                        initial: "if (lives ______ 0) { ... }",
                        solution: "==",
                        fullSolution: "if (lives == 0) { ... }",
                        explanation: "Use `==` to check.",
                        checkRegex: /==/
                    }
                ]
            }
        ]
    }
];

// --- 2. Define Procedural Topics (Kid-Friendly) ---

const proceduralTopics = [
    { 
        name: "Loops", 
        keyword: "foreach", 
        kidExpl: "Loops help the computer do the same thing many times without getting tired.",
        memoryTip: "Think of a race car going around a track.",
        codeTask: "Write a loop to go through every `item` in the `list`.",
        codeTemplate: "foreach(var item in list) {\n    \n}",
        codeSolution: "foreach(var item in list) {\n    \n}",
        codeRegex: /foreach\s*\(\s*var\s+item\s+in\s+list\s*\)/
    },
    { 
        name: "Arrays", 
        keyword: "[]", 
        kidExpl: "An Array is like a tray with many slots to hold things side-by-side.",
        memoryTip: "Think of an egg carton holding eggs.",
        codeTask: "Create an array of numbers named `nums` with 1, 2, and 3.",
        codeTemplate: "int[] nums = [______];",
        codeSolution: "int[] nums = [1, 2, 3];",
        codeRegex: /int\s*\[\s*\]\s*nums\s*=\s*\[\s*1\s*,\s*2\s*,\s*3\s*\]\s*;/
    },
    { 
        name: "Methods", 
        keyword: "=>", 
        kidExpl: "A Method is a shortcut. We give a name to a list of instructions.",
        memoryTip: "Think of a magic spell word that does many things at once.",
        codeTask: "Create a short method named `Jump` that prints \"Jump!\".",
        codeTemplate: "void Jump() => ______;",
        codeSolution: "void Jump() => Console.WriteLine(\"Jump!\");",
        codeRegex: /void\s+Jump\s*\(\s*\)\s*=>\s*Console\.WriteLine\s*\(\s*"Jump!"\s*\)\s*;/
    },
    { 
        name: "Classes", 
        keyword: "class", 
        kidExpl: "A Class is a blueprint. It tells the computer how to build something.",
        memoryTip: "Think of a drawing of a robot before you build it.",
        codeTask: "Define a class named `Robot`.",
        codeTemplate: "______ Robot {\n}",
        codeSolution: "class Robot {\n}",
        codeRegex: /class\s+Robot/
    },
    { 
        name: "Inheritance", 
        keyword: ":", 
        kidExpl: "Inheritance is when a child gets traits from a parent.",
        memoryTip: "Like how a 'Car' is a type of 'Vehicle'.",
        codeTask: "Make `Dog` inherit from `Animal`.",
        codeTemplate: "class Dog ______ Animal {}",
        codeSolution: "class Dog : Animal {}",
        codeRegex: /class\s+Dog\s*:\s*Animal/
    },
    { 
        name: "Interfaces", 
        keyword: "interface", 
        kidExpl: "An Interface is a rule book. It says what something MUST do.",
        memoryTip: "Like the rules of a game.",
        codeTask: "Create an interface named `IPlayable`.",
        codeTemplate: "______ IPlayable {}",
        codeSolution: "interface IPlayable {}",
        codeRegex: /interface\s+IPlayable/
    },
    { 
        name: "Lists", 
        keyword: "List", 
        kidExpl: "A List is a bag of items. You can add or take away items anytime.",
        memoryTip: "Like a shopping list.",
        codeTask: "Create a list of text named `names`.",
        codeTemplate: "List<string> names = [______];",
        codeSolution: "List<string> names = [\"A\", \"B\"];",
        codeRegex: /List\s*<\s*string\s*>\s*names\s*=\s*\[.*\]\s*;/
    },
    { 
        name: "LINQ", 
        keyword: "Select", 
        kidExpl: "LINQ helps us find specific things in a big pile.",
        memoryTip: "Like picking only the red candies from a bowl.",
        codeTask: "Use Select to pick items from `data`.",
        codeTemplate: "var result = data.______(x => x);",
        codeSolution: "var result = data.Select(x => x);",
        codeRegex: /data\.Select/
    },
    { 
        name: "Exceptions", 
        keyword: "try", 
        kidExpl: "Exceptions are safety nets. They catch errors so the program doesn't crash.",
        memoryTip: "Like wearing a helmet.",
        codeTask: "Wrap the code in a try-catch block.",
        codeTemplate: "______ {\n    Danger();\n} catch {}",
        codeSolution: "try {\n    Danger();\n} catch {}",
        codeRegex: /try\s*\{.*\}\s*catch/s
    },
    { 
        name: "File I/O", 
        keyword: "File", 
        kidExpl: "This lets us save our work to a file on the computer.",
        memoryTip: "Like saving your game progress.",
        codeTask: "Write \"Hi\" to \"test.txt\".",
        codeTemplate: "File.WriteAllText(\"test.txt\", \"Hi\");",
        codeSolution: "File.WriteAllText(\"test.txt\", \"Hi\");",
        codeRegex: /File\.WriteAllText/
    }
];

// --- 3. Helper: Generate Review Chapter ---

function generateReviewChapter(chapterIndex, previousContent) {
    const reviewLessons = [];
    
    // Shuffle and pick up to 5 unique topics
    const shuffled = [...previousContent].sort(() => 0.5 - Math.random());
    const topicsToReview = shuffled.slice(0, 5);
    
    topicsToReview.forEach((topic, i) => {
        // Randomly decide if we want a Code Task or a Keyword check (if Code Task exists)
        // 70% chance for code task, 30% chance for simple keyword check
        const useCodeTask = topic.codeTask && Math.random() > 0.3; 

        const instruction = useCodeTask ? topic.codeTask : `Type the special word for ${topic.name}:`;
        const initial = useCodeTask ? (topic.codeTemplate || "") : "";
        const solution = useCodeTask ? (topic.codeSolution || topic.keyword) : topic.keyword;
        
        // Ensure regex is correct for the chosen type
        let checkRegex;
        if (useCodeTask && topic.codeRegex) {
            checkRegex = topic.codeRegex;
        } else {
            // Fallback or Keyword regex
            checkRegex = new RegExp(topic.keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
        }

        reviewLessons.push({
            id: `rev-${chapterIndex}-${i}`,
            title: `Challenge: ${topic.name}`,
            steps: [
                {
                    type: "theory",
                    content: `**Review Time!**\n\n**${topic.name}**: ${topic.kidExpl}\n\n*Tip: ${topic.memoryTip}*`
                },
                {
                    type: "code",
                    instruction: instruction,
                    initial: initial,
                    solution: solution,
                    checkRegex: checkRegex
                }
            ]
        });
    });

    return {
        id: `chapter-review-${chapterIndex}`,
        title: `Review Checkpoint`, 
        lessons: reviewLessons
    };
}

// --- 4. Build the Curriculum ---

const curriculum = [];
let learnedTopics = [
    { 
        name: "Basics", 
        keyword: "Console", 
        kidExpl: "We tell the computer to write text.", 
        memoryTip: "Console is the screen.",
        codeTask: "Write code to print \"Hi\".",
        codeTemplate: "Console.WriteLine(______);",
        codeSolution: "Console.WriteLine(\"Hi\");",
        codeRegex: /Console\.WriteLine\s*\(\s*"Hi"\s*\)\s*;/
    },
    { 
        name: "Variables", 
        keyword: "var", 
        kidExpl: "We store information in boxes.", 
        memoryTip: "var = variable box.",
        codeTask: "Create a box named `x` with 10 inside.",
        codeTemplate: "var x = ______;",
        codeSolution: "var x = 10;",
        codeRegex: /var\s+x\s*=\s*10\s*;/
    },
    { 
        name: "Logic", 
        keyword: "if", 
        kidExpl: "We ask questions to make choices.", 
        memoryTip: "if this, then that.",
        codeTask: "Check if `x` is 10.",
        codeTemplate: "if (______) {}",
        codeSolution: "if (x == 10) {}",
        codeRegex: /if\s*\(\s*x\s*==\s*10\s*\)/
    }
]; 

let chapterCounter = 1; // Track actual chapter numbers

// A. Add Core Chapters
coreChapters.forEach(chapter => {
    // Update ID and Title to match counter
    chapter.title = chapter.title.replace(/Chapter \d+/, `Chapter ${chapterCounter}`);
    curriculum.push(chapter);
    chapterCounter++;
    
    // Logic for Core Reviews (every 2 chapters or if long)
    if (chapter.lessons.length > 4 || (chapterCounter - 1) % 2 === 0) {
        curriculum.push(generateReviewChapter(chapterCounter, learnedTopics));
    }
});

// B. Add Procedural Chapters
proceduralTopics.forEach((topic, index) => {
    const chapterId = `chapter-proc-${index}`;
    
    // Create a chapter
    const newChapter = {
        id: chapterId,
        title: `Chapter ${chapterCounter}: ${topic.name}`,
        lessons: []
    };

    // Generate 3 distinct lessons per topic
    
    // Lesson 1: Introduction
    newChapter.lessons.push({
        id: `l-proc-${index}-1`,
        title: `What is ${topic.name}?`,
        steps: [
            {
                type: "theory",
                content: `**New Topic: ${topic.name}**\n\n${topic.kidExpl}\n\n**Remember:** ${topic.memoryTip}`
            },
            {
                type: "quiz",
                question: `What is true about ${topic.name}?`,
                options: ["It is for cooking", "It is a type of bird", topic.kidExpl.split('.')[0] || "It helps us code", "It deletes files"],
                correct: 2,
                explanation: topic.kidExpl
            }
        ]
    });

    // Lesson 2: The Keyword
    newChapter.lessons.push({
        id: `l-proc-${index}-2`,
        title: `The Special Word: ${topic.keyword}`,
        steps: [
            {
                type: "theory",
                content: `To use **${topic.name}**, we use the special word: \`${topic.keyword}\`.\n\nWhenever you see \`${topic.keyword}\`, you know it is about ${topic.name}.`
            },
            {
                type: "code",
                instruction: `Type the special word for ${topic.name}:`,
                initial: "",
                solution: topic.keyword,
                checkRegex: new RegExp(topic.keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i')
            }
        ]
    });

    // Lesson 3: Practice
    newChapter.lessons.push({
        id: `l-proc-${index}-3`,
        title: `Let's Use ${topic.name}`,
        steps: [
            {
                type: "theory",
                content: `Now let's write some real code with **${topic.name}**!`
            },
            {
                type: "code",
                instruction: topic.codeTask,
                initial: topic.codeTemplate,
                solution: topic.codeSolution,
                checkRegex: topic.codeRegex
            }
        ]
    });

    // Add to curriculum
    curriculum.push(newChapter);
    learnedTopics.push(topic);
    
    // Always add review after procedural chapters
    curriculum.push(generateReviewChapter(chapterCounter, learnedTopics));
    
    chapterCounter++;
});

// C. Final Game Chapter
curriculum.push({
    id: "chapter-final",
    title: "Final Chapter: Making Games",
    lessons: [
        {
            id: "game-1",
            title: "Game Loop",
            steps: [
                {
                    type: "theory",
                    content: "The Game Loop is the heartbeat of your game. It runs over and over again to make things move."
                },
                {
                    type: "code",
                    instruction: "Create a void Update method.",
                    initial: "void Update() { }",
                    solution: "void Update() { }",
                    checkRegex: /void\s+Update\s*\(\s*\)\s*\{\s*\}/
                }
            ]
        }
    ]
});

// Add Final Review after Game Dev Chapter
learnedTopics.push({ name: "Game Dev", keyword: "Update", kidExpl: "The Game Loop makes the game move and react.", memoryTip: "Like the heartbeat of the game." });
curriculum.push(generateReviewChapter(chapterCounter, learnedTopics));

