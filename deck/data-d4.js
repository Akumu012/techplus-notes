window.D = window.D || { obj: {}, rev: {}, ex: {} };

D.obj["4.1"] = { n: "Programming language categories", d: 4, v: "#126–131",
  cards: [
    ["Low-level vs high-level languages?", "Low-level languages (machine code, assembly) are close to the hardware. High-level languages (Python, Java, C#) read more like human language and are easier to write."],
    ["What is assembly language?", "A low-level language with human-readable instructions that map closely to CPU instructions. It is specific to a processor type."],
    ["Compiled languages?", "A compiler translates all the source code to machine code before it runs. Fast programs, but you recompile for each platform. Examples: C, C++, Go, Rust."],
    ["Interpreted languages?", "An interpreter runs the code line by line at run time. Easier to test and more portable, usually slower. Examples: Python, JavaScript, Ruby."],
    ["Scripting languages?", "Usually interpreted languages used to automate tasks, for example Bash, PowerShell, Python and JavaScript."],
    ["Markup languages?", "Describe structure and presentation, not logic. Examples: HTML, XML, Markdown."],
    ["Query languages?", "Used to retrieve and change data in a database. Example: SQL."],
    ["Who wrote the first computer program?", "Ada Lovelace, in 1843, for Charles Babbage's Analytical Engine (designed but never built)."],
    ["What is machine code?", "The 1s and 0s that a CPU actually understands. A program is step-by-step instructions, and the computer does only what it is told."],
    ["What is syntax?", "A language's rules: statements, symbols, capitalization, punctuation and comments."],
    ["What does case-sensitive mean?", "Upper and lower case count as different. In Java and Python, MyShoes and myshoes are two different names."],
    ["How do you choose a programming language?", "By the platform or OS, the performance needed, and preference. Hello World is one line in Python but about 20 in assembly."],
    ["What does a compiler produce?", "A binary executable (.exe). Compiled code is fastest with full hardware access (good for games), but must be ported to each platform."],
    ["What does porting mean?", "Rebuilding compiled code for a different platform. An Xbox .exe will not run on a PlayStation."],
    ["What is bytecode with a runtime engine?", "Code (Java, C#) compiled to bytecode, which a runtime engine translates at run time. It runs anywhere and is between compiled and interpreted in speed."],
    ["Interpreted language pros and cons?", "Pros: portable (platform-independent) and easier to debug. Cons: slower, with limited system access. Examples: Python, JavaScript, Ruby, Perl."],
    ["Which scripting tools come with operating systems?", "PowerShell (with its ISE editor) for Windows admin tasks, Command Prompt batch files, and Bash on Linux."],
    ["Why is HTML not a programming language?", "It makes no decisions. It only describes structure."],
    ["Name the main HTML tags.", "<!DOCTYPE html>, <head> (title, stylesheets, metadata), <body> (what is shown), <p> (paragraph) and <a href> (link). A closing tag adds a slash: </p>."],
    ["How is XML structured?", "With tags nested inside each other like boxes inside boxes."],
    ["Assembly language traits?", "The simplest human-readable language. Low-level, no compiler or interpreter needed, fast, tied to specific hardware, direct memory access, hard to write."],
    ["How does a website search use SQL?", "Your search (for example on IMDb) is translated into SQL, the database is searched, and a report of results is shown."]
  ],
  quiz: [
    ["HTML belongs to which language category?", ["Markup", "Query", "Compiled", "Assembly"], 0, "HTML describes the structure of web pages. It is a markup language."],
    ["SQL is used mainly for what?", ["Querying and changing data in databases", "Drawing web pages", "Writing device firmware by hand", "Compiling C programs"], 0, "SQL is a query language."],
    ["Which is closest to the hardware?", ["Python", "Assembly", "HTML", "SQL"], 1, "Assembly is a low-level language that maps to CPU instructions."],
    ["Which statement describes a compiled language?", ["Code is translated to machine code before it runs", "Code is executed line by line at run time", "It only describes page layout", "It only queries data"], 0, "A compiler translates the whole program ahead of time."],
    ["Which of these is usually interpreted?", ["C++", "Python", "Assembly", "Rust"], 1, "Python is normally run by an interpreter."],
    ["PowerShell and Bash are examples of which category?", ["Scripting", "Markup", "Query", "Assembly"], 0, "They automate tasks, which makes them scripting languages."],
    ["Who wrote the first computer program, in 1843?", ["Ada Lovelace", "Grace Hopper", "Alan Turing", "Linus Torvalds"], 0, "She wrote it for Babbage's Analytical Engine."],
    ["In Python, are Total and total the same variable?", ["No, Python is case-sensitive", "Yes, case never matters", "Only on Windows", "Only inside comments"], 0, "Java and Python treat upper and lower case as different."],
    ["A game is compiled into an .exe for Xbox. What must happen before it runs on PlayStation?", ["It must be ported", "Nothing", "It must be zipped", "It must be renamed"], 0, "Compiled code is tied to its platform."],
    ["Java and C# are compiled to what, then translated by a runtime engine?", ["Bytecode", "HTML", "SQL", "Assembly only"], 0, "Bytecode runs anywhere a runtime engine exists."],
    ["Which is an advantage of interpreted languages?", ["Portable and easier to debug", "Fastest possible speed", "Full hardware access", "No source code needed"], 0, "They are slower with limited system access."],
    ["Why is HTML not considered a programming language?", ["It makes no decisions", "It is too new", "It only runs on Macs", "It uses binary"], 0, "Markup only describes structure."],
    ["Which HTML section holds the visible content?", ["<body>", "<head>", "<title>", "<!DOCTYPE>"], 0, "<head> holds the title, stylesheets and metadata."],
    ["Which language is low-level, hardware-specific and needs no compiler?", ["Assembly", "Python", "Java", "SQL"], 0, "Assembly is fast but hard to write."],
    ["Which tool writes Windows admin scripts?", ["PowerShell", "HTML", "SQL", "Excel"], 0, "Bash is the Linux equivalent."]
  ]
};

D.obj["4.2"] = { n: "Fundamental data types", d: 4, v: "#132–137",
  cards: [
    ["What is a data type?", "It defines what kind of value a variable holds (text, whole number, decimal, true/false) and which operations are allowed."],
    ["Char?", "A single character such as 'A' or '7' or '#'."],
    ["String?", "A sequence of characters (text), such as \"Hello\" or \"123 Main St\"."],
    ["Integer?", "A whole number with no decimal part, such as 42 or -7."],
    ["Float?", "A number with a decimal point, such as 3.14 or -0.5."],
    ["Boolean?", "Only two values: true or false."],
    ["How do 42, \"42\" and 42.0 differ?", "42 is an integer. \"42\" in quotes is a string (text). 42.0 is a float."],
    ["Why does a data type matter?", "Hardware sees only 1s and 0s. The data type decides which operations work on a value."],
    ["Can you do math on \"51\" stored as a string?", "Not directly. A string like a house number must be converted to a number first. A digit stored as a char cannot be used in math."],
    ["How big is an integer?", "1 to 8 bytes. Whole numbers, positive or negative, no decimal."],
    ["How big is a float, and what is a double?", "A float is 4 to 8 bytes and holds decimals (and whole numbers like 4.0). A double is bigger and more precise."],
    ["What is fixed-point used for?", "Money, such as $9.95. It keeps a set number of decimal digits."],
    ["How big are a char and a Boolean?", "A char is 1 byte. A Boolean is 1 bit (TRUE/FALSE, 1/0) and is used in if-then decisions."],
    ["Are the quotes part of a string?", "No. They only mark where the string starts and ends. Strings have no real length limit."],
    ["What is an escape character?", "A backslash \\ that lets you put a quote inside a string: \"John said \\\"Hello\\\"\"."],
    ["What do the Boolean operators &&, ||, ^ and ! do?", "&& AND: both true. || OR: either true. ^ XOR: true only if the two sides differ. ! NOT: flips the value."],
    ["Is \"Hello\" equal to \"hello\"?", "No. Unicode strings are compared character by character, so case matters, and look-alike characters (false friends) are not equal."]
  ],
  quiz: [
    ["Which data type stores only true or false?", ["String", "Integer", "Boolean", "Float"], 2, "A Boolean has two possible values."],
    ["Which data type stores the value 3.14?", ["Float", "Integer", "Char", "Boolean"], 0, "Numbers with decimals are floats."],
    ["Which data type stores the text Hello?", ["String", "Boolean", "Integer", "Float"], 0, "A sequence of characters is a string."],
    ["Which data type stores a single character such as A?", ["Char", "String", "Float", "Boolean"], 0, "Char stores one character."],
    ["Which data type is best for the number of items in stock, such as 1500?", ["Integer", "Float", "Boolean", "Char"], 0, "A whole-number count is an integer."],
    ["In most languages, the value \"123\" in quotes is what data type?", ["Integer", "Float", "String", "Boolean"], 2, "Quotes make it text, so it is a string."],
    ["Which data type is best for a price like $9.95?", ["Fixed-point", "Char", "Boolean", "String"], 0, "Fixed-point keeps a set number of decimal digits, ideal for money."],
    ["How much storage does a Boolean need?", ["1 bit", "1 byte", "4 bytes", "8 bytes"], 0, "TRUE or FALSE fits in one bit."],
    ["How much storage does a char use?", ["1 byte", "1 bit", "8 bytes", "No limit"], 0, "One letter, digit or symbol is 1 byte."],
    ["Which is bigger and more precise than a float?", ["Double", "Char", "Boolean", "Integer"], 0, "A double holds more digits."],
    ["A house number is stored as the string \"51\". What must you do before adding 1 to it?", ["Convert it to a number", "Nothing", "Make it a Boolean", "Put it in quotes"], 0, "Strings must be converted before math."],
    ["Which character lets you put a quote mark inside a string?", ["The backslash escape character \\", "A comma", "A hash #", "A semicolon"], 0, "\\\" places a quote inside the string."],
    ["Which Boolean operator is true only when the two sides are different?", ["XOR (^)", "AND (&&)", "OR (||)", "NOT (!)"], 0, "XOR is exclusive OR."],
    ["Which Boolean operator flips TRUE to FALSE?", ["NOT (!)", "AND (&&)", "OR (||)", "XOR (^)"], 0, "NOT reverses the value."],
    ["A program compares \"Hello\" and \"hello\". Are they equal?", ["No, strings are compared character by character", "Yes, always", "Only in Python", "Only if both are chars"], 0, "Upper and lower case are different characters."]
  ]
};

D.obj["4.3"] = { n: "Programming concepts", d: 4, v: "#140–142, 150–151",
  cards: [
    ["What is an identifier?", "The name you give a variable, function or object. Names cannot contain spaces or begin with a number, and should be meaningful, such as total_price."],
    ["Variable vs constant?", "A variable holds a value that can change. A constant holds a value that stays fixed."],
    ["What are containers?", "Things that hold values: variables, constants and arrays."],
    ["What is an array?", "An ordered collection of items accessed by position (index). Indexes usually start at 0."],
    ["What is a function?", "A named, reusable block of code. It can take inputs (parameters) and can return a result."],
    ["What is an object?", "A bundle of data (properties or attributes) and actions (methods), created from a class."],
    ["Why use functions?", "To avoid repeating code, make programs easier to read, and fix a bug in one place."],
    ["What does declaring a variable mean?", "Giving it a type and a starting value at the start of the routine. Skipping this makes code harder to read and error-prone."],
    ["Give examples of a variable and a constant.", "Variable: Shoes = 7, or a signed-in true/false that changes. Constant: pi to 15 decimal places, which never changes."],
    ["Where does index 0 point in [23, 7, 451]?", "To 23. Arrays start counting at 0, so 451 is at index 2. Arrays are usually looped through with a for loop."],
    ["What is a multidimensional array?", "An array of arrays: a table is 2D, a cube is 3D."],
    ["Array vs vector?", "Both hold values of the same type. An array has a fixed size; a vector's size can change at runtime."],
    ["How do you call a function?", "By its name plus parentheses holding the arguments (inputs). It processes them and returns a value. Functions can be nested."],
    ["What does DRY mean?", "Don't Repeat Yourself. Put repeated code in a reusable function."],
    ["Class vs object?", "A class is the blueprint. An object is a specific thing built from it (class Cup → objects paper cup, mug, trophy)."],
    ["Properties vs methods?", "Properties are attributes (material, weight). Methods are actions (accelerate, brake)."],
    ["What is encapsulation?", "Keeping an object's properties as private fields so other code cannot easily change them."],
    ["Which languages support object-oriented programming (OOP)?", "C++, C# and Python, among others. OOP models real-world things."]
  ],
  quiz: [
    ["In most languages, what is the index of the first item in an array?", ["0", "1", "-1", "10"], 0, "Array indexes normally start at 0."],
    ["Which value should be stored as a constant?", ["The number of items in a cart", "The value of pi", "The current temperature", "A user's name"], 1, "A constant does not change during the program."],
    ["What is a function?", ["A reusable named block of code", "A hardware component", "A type of loop only", "A file extension"], 0, "Functions package code you can call again and again."],
    ["An object typically contains what?", ["Properties and methods", "Only comments", "Only numbers", "Only images"], 0, "Objects bundle data and actions."],
    ["Which is a valid identifier?", ["total_price", "2total", "total price", "total-price!"], 0, "Identifiers cannot start with a number or contain spaces and most symbols."],
    ["What is the difference between a variable and a constant?", ["A variable can change, a constant cannot", "A constant can change, a variable cannot", "They are the same", "Variables store only text"], 0, "Variables are changeable. Constants stay fixed."],
    ["In the array [23, 7, 451], which value is at index 2?", ["451", "7", "23", "None"], 0, "Index 0 is 23, index 1 is 7, index 2 is 451."],
    ["Which container can change size while the program runs?", ["Vector", "Array", "Constant", "Char"], 0, "Arrays have a fixed size."],
    ["A spreadsheet-like grid of values stored in code is which kind of array?", ["2D (multidimensional)", "1D", "Boolean", "Constant"], 0, "A table is 2D; a cube is 3D."],
    ["What does DRY stand for?", ["Don't Repeat Yourself", "Data Returns Yes", "Define Run Yield", "Debug Rerun Yourself"], 0, "Reuse functions instead of copying code."],
    ["The values you pass into a function's parentheses are called", ["Arguments", "Methods", "Classes", "Comments"], 0, "The function returns a value after processing them."],
    ["In OOP, what is the blueprint that objects are built from?", ["Class", "Method", "Property", "Array"], 0, "A mug is an object of the class Cup."],
    ["A car object can accelerate and brake. These are its", ["Methods", "Properties", "Constants", "Arguments"], 0, "Properties are attributes such as colour and weight."],
    ["Keeping an object's data private so other code cannot easily change it is called", ["Encapsulation", "Iteration", "Compilation", "Escaping"], 0, "Encapsulation protects the object's fields."],
    ["When should you declare a variable?", ["At the start of the routine, with a type and starting value", "Never", "Only at the end", "Only inside comments"], 0, "It makes code clearer and less error-prone."]
  ]
};

D.obj["4.4"] = { n: "Organization and logic", d: 4, v: "#138–139, 143–149",
  cards: [
    ["What is pseudocode?", "A plain-language outline of a program's steps. It is not real code and has no strict syntax."],
    ["Flowchart shapes?", "Oval: start or end. Rectangle: process. Diamond: decision. Parallelogram: input or output. Arrows show flow."],
    ["What is branching?", "Choosing what runs based on a condition: if, else if, else."],
    ["Example of an if/else?", "IF age >= 18 THEN print adult ELSE print minor."],
    ["What is looping?", "Repeating a block of code."],
    ["While loop?", "Repeats while a condition stays true. The condition is checked first, and if it never becomes false the loop never ends (infinite loop)."],
    ["For loop?", "Repeats a set number of times, such as once for each item in a list."],
    ["Boolean operators?", "AND is true only if both parts are true. OR is true if either is true. NOT flips true and false."],
    ["Comparison operators?", "== equal, != not equal, < less than, > greater than, <= and >= with equality."],
    ["What order do you plan a program in?", "Define what it does (variables, inputs, outputs, screens, outcomes), then flowchart, then pseudocode, then code."],
    ["Script vs program?", "A script is interpreted by a scripting engine and automates tasks. A program is compiled to machine code and runs on the OS."],
    ["What is an algorithm?", "Step-by-step problem-solving logic."],
    ["Name the six pseudocode constructs.", "SEQUENCE, WHILE (condition checked at the start), REPEAT-UNTIL (condition at the end), FOR, IF-THEN-ELSE and CASE (a general IF-THEN-ELSE). Written in UPPERCASE."],
    ["WHILE vs REPEAT-UNTIL?", "WHILE checks its condition at the start, so it may never run. REPEAT-UNTIL checks at the end, so it always runs at least once."],
    ["Pseudocode keywords for SEQUENCE?", "Input: READ, OBTAIN, GET. Output: PRINT, DISPLAY, SHOW. Compute: CALCULATE, COMPUTE, DETERMINE. Initialize: SET, INIT. Also INCREMENT and DECREMENT."],
    ["Name the kinds of program flow.", "Sequential (the default), conditional (if-then-else), loops, function call (jump, run, return) and exception (error handling)."],
    ["FOR vs WHILE example?", "FOR: deal exactly 5 cards. WHILE: keep playing while health > 0."],
    ["How are comments written and why?", "With #, ' or // depending on the language. The computer ignores them; they explain why and how the code works. Windows 11 has about 50 million lines of code."],
    ["What are the debugging steps?", "Reproduce the bug, understand it, gather logs, use tools, and divide and conquer."],
    ["Where does the word bug come from?", "Grace Hopper's team found a moth in a 1940s computer."]
  ],
  quiz: [
    ["Which flowchart shape represents a decision?", ["Oval", "Rectangle", "Diamond", "Parallelogram"], 2, "A diamond marks a yes/no decision."],
    ["Which loop repeats as long as a condition is true?", ["While loop", "Variable", "Constant", "Comment"], 0, "A while loop keeps going while its condition holds."],
    ["You know exactly how many times to repeat a task. Which loop fits best?", ["For loop", "Infinite loop", "Comment", "Array"], 0, "A for loop is count-controlled."],
    ["What is pseudocode?", ["Plain-language outline of program logic", "Machine code", "A compiler", "A database"], 0, "Pseudocode describes steps without strict syntax."],
    ["With Boolean AND, when is the result true?", ["When either part is true", "When both parts are true", "When both are false", "Never"], 1, "AND needs both conditions to be true."],
    ["What is the most common cause of an infinite while loop?", ["The condition never becomes false", "Too many comments", "Using an array", "A float variable"], 0, "If nothing changes the condition, the loop never ends."],
    ["Which statement runs different code depending on a condition?", ["If/else branching", "A comment", "A constant", "A class diagram"], 0, "Branching chooses between paths."],
    ["Which flowchart shape shows input or output?", ["Parallelogram", "Oval", "Diamond", "Rectangle"], 0, "Oval is start/end, rectangle is a process."],
    ["Which loop always runs at least once?", ["REPEAT-UNTIL", "WHILE", "FOR with 0 repeats", "IF-THEN"], 0, "REPEAT-UNTIL checks its condition at the end."],
    ["Which pseudocode construct is a general form of IF-THEN-ELSE with many options?", ["CASE", "SEQUENCE", "FOR", "INCREMENT"], 0, "CASE picks one of several paths."],
    ["Which pseudocode keyword shows output?", ["DISPLAY", "READ", "SET", "INCREMENT"], 0, "PRINT, DISPLAY and SHOW are output; READ, OBTAIN and GET are input."],
    ["What is the correct order for planning a program?", ["Define it, flowchart, pseudocode, code", "Code, test, flowchart", "Pseudocode, define, code", "Code first, plan later"], 0, "Plan before writing code."],
    ["A game keeps running while the player's health is above 0. Which loop fits?", ["WHILE", "FOR", "CASE", "SEQUENCE"], 0, "WHILE repeats as long as the condition holds."],
    ["Which kind of program flow handles errors?", ["Exception", "Sequential", "Comment", "Constant"], 0, "Exception handling deals with errors."],
    ["What does the computer do with comments?", ["Ignores them", "Runs them first", "Compiles them into the .exe", "Sends them to the user"], 0, "Comments are for people reading the code."],
    ["What is the first step in debugging?", ["Reproduce the bug", "Delete the code", "Add comments", "Buy more RAM"], 0, "Then understand, gather logs, use tools, divide and conquer."],
    ["A script differs from a compiled program because a script is", ["Interpreted by a scripting engine", "Always faster", "Written in binary", "Run by the BIOS"], 0, "Programs are compiled to machine code."]
  ]
};

D.rev[4] = [
  ["Which language category does CSS or HTML describe?", ["Markup and presentation languages", "Compiled languages", "Query languages", "Assembly"], 0, "HTML structures content and is a markup language.", "4.1"],
  ["A language translated fully to machine code before running is called what?", ["Compiled", "Interpreted", "Markup", "Query"], 0, "A compiler translates code ahead of time.", "4.1"],
  ["Which language is used to retrieve data from a database?", ["SQL", "HTML", "Assembly", "Markdown"], 0, "SQL is a query language.", "4.1"],
  ["Which data type holds true or false?", ["Boolean", "Float", "String", "Char"], 0, "A Boolean has two values.", "4.2"],
  ["Which data type best stores a price such as 19.99?", ["Float", "Integer", "Char", "Boolean"], 0, "Decimal numbers are floats.", "4.2"],
  ["Which data type is the word \"password\" in quotes?", ["String", "Integer", "Boolean", "Float"], 0, "Text is a string.", "4.2"],
  ["What is the index of the first element of an array in most languages?", ["0", "1", "2", "-1"], 0, "Counting starts at zero.", "4.3"],
  ["Which structure is a named, reusable block of code?", ["Function", "Constant", "Comment", "Array"], 0, "Functions can be called repeatedly.", "4.3"],
  ["Which identifier name is valid in most languages?", ["user_name", "1user", "user name", "user@name"], 0, "Identifiers cannot start with digits or contain spaces and most symbols.", "4.3"],
  ["Which flowchart shape asks a yes/no question?", ["Diamond", "Oval", "Rectangle", "Parallelogram"], 0, "A diamond is a decision.", "4.4"],
  ["Which loop is best when you know the number of repeats?", ["For loop", "While loop with no end", "A comment", "A constant"], 0, "A for loop is count-controlled.", "4.4"],
  ["In an IF/ELSE, what runs when the condition is false?", ["The ELSE block", "The IF block", "Nothing ever", "The whole program restarts"], 0, "ELSE handles the false case.", "4.4"],
  ["Java and C# compile to bytecode. What runs it?", ["A runtime engine", "The BIOS", "A web browser only", "SQL"], 0, "Bytecode runs anywhere a runtime engine exists.", "4.1"],
  ["Which language is case-sensitive?", ["Python", "None", "Only HTML", "Only SQL"], 0, "In Python, MyShoes and myshoes differ.", "4.1"],
  ["Which data type is best for money?", ["Fixed-point", "Boolean", "Char", "Integer"], 0, "It keeps a set number of decimal places.", "4.2"],
  ["What does XOR return when both inputs are TRUE?", ["FALSE", "TRUE", "An error", "0.5"], 0, "XOR is true only when the inputs differ.", "4.2"],
  ["A class is a blueprint. What is built from it?", ["An object", "A comment", "A loop", "A constant"], 0, "Objects have properties and methods.", "4.3"],
  ["Which loop checks its condition at the end?", ["REPEAT-UNTIL", "WHILE", "FOR", "IF-THEN"], 0, "It always runs at least once.", "4.4"]
];

D.ex.c7 = { day: 13, lbl: "Days 13–14", title: "Days 13–14 exercises",
  intro: "Work these on paper, then check. When you finish, take the 30-question domain 4 quiz.",
  sections: [
    { h: "Sort the languages (4.1)", intro: "Categories: compiled, interpreted, scripting, markup, query, assembly.", items: [
      ["Python", "Interpreted (and used for scripting).", ["interpreted", "scripting"]],
      ["C++", "Compiled.", ["compiled"]],
      ["HTML", "Markup.", ["markup"]],
      ["SQL", "Query.", ["query"]],
      ["Bash", "Scripting (interpreted).", ["scripting", "interpreted"]],
      ["XML", "Markup.", ["markup"]],
      ["x86 assembly", "Assembly (low level).", ["assembly"]],
      ["C", "Compiled.", ["compiled"]],
      ["JavaScript", "Interpreted (scripting).", ["interpreted", "scripting"]],
      ["PowerShell", "Scripting (interpreted).", ["scripting", "interpreted"]]
    ] },
    { h: "Pseudocode with every data type (4.2)", items: [
      ["Write 3 lines that use a char, a string, an integer, a float and a Boolean.", "Example: grade = 'A' (char). name = \"Sam\" (string). age = 17 (integer). price = 4.99 (float). isMember = true (Boolean)."]
    ] },
    { h: "Flowchart for a login check (4.4)", items: [
      ["Draw a flowchart for a login check with one branch and one loop.", "Pseudocode: START. attempts = 0. WHILE attempts < 3: INPUT password. IF password = stored password THEN print Welcome and STOP, ELSE attempts = attempts + 1. END WHILE. Print Account locked. END. Shapes: ovals for START/END, parallelogram for INPUT, diamond for the IF and for the loop test, rectangles for the assignments."]
    ] }
  ],
  links: [["Quiz 4.1", "q4-1"], ["Quiz 4.2", "q4-2"], ["Quiz 4.3", "q4-3"], ["Quiz 4.4", "q4-4"], ["30-question domain 4 quiz", "k4"]]
};
