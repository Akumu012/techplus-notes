window.D = window.D || { obj: {}, rev: {}, ex: {} };

D.obj["5.1"] = { n: "Value of data", d: 5, v: "#152–157",
  cards: [
    ["Data, information and insight?", "Data is raw facts and figures. Information is data given meaning and context. An insight is a conclusion drawn from information that you can act on."],
    ["Why is data valuable?", "It is a business asset. It helps organizations understand customers, improve products and cut costs."],
    ["What are data-driven decisions?", "Choices based on analysis of data rather than guesses or habit."],
    ["What is data monetization?", "Earning money from data, for example selling data products, targeted advertising or data-based services."],
    ["What is data analytics?", "Examining data to find patterns, trends and relationships."],
    ["What is big data?", "Datasets too large, fast or varied for ordinary tools. Described by volume, velocity and variety."],
    ["What is PII?", "Personally identifiable information: anything that can show who you are. Unique to you, so protect it."],
    ["Give examples of direct PII.", "Full name, home address, phone number, SSN or National Insurance number, email, bank account number, passport and driver's licence numbers, login credentials, VIN, browser history, social media posts, IP address."],
    ["What is indirect PII?", "General details true for many people (ZIP code, gender, height, weight, eye colour, race, a common last name, job position and employer). Combined with other details they can identify you."],
    ["Why does everyone need to protect PII?", "Threat actors can join pieces together to commit identity fraud. Nobody is too unimportant to be a target."],
    ["What is identity fraud?", "Someone pretends to be you to take your money or damage your credit score, which affects loans and credit cards."],
    ["How should you contact your bank safely?", "Call them yourself, or go straight to the real app or website. Never click links in suspicious emails."],
    ["What is targeted advertising?", "Ads based on what you shop for, click and look at, collected by algorithms that find patterns you fit."],
    ["What are cookies?", "Small text files stored on your device that let websites track what you do: pages visited, searches, shopping cart items. They also make sites work better."],
    ["Why can a shopping cart be empty in a different browser?", "Cookies are specific to each browser. Chrome and Safari do not share them."],
    ["What happens if you decline a cookie policy?", "The site keeps asking every visit. If you accept, your choice is saved in a cookie."],
    ["Does clearing cookies speed up your computer?", "No. It may fix a page display issue or load a page faster, but it does not change the computer's performance."],
    ["What is a data broker?", "A business that collects, sorts, organizes and sells data. Must follow privacy laws, and the data must be legally licensed for use."],
    ["Why does licensing matter for data?", "Ownership (you or the company) depends on the licensing agreement. Details are in the Terms of Service fine print."],
    ["Name private search engines.", "DuckDuckGo, Brave Search and Swisscows. They do not track your searches."],
    ["How can you earn from your own data?", "Complete surveys for points, or share fitness or health data with apps for discounts or prizes."]
  ],
  quiz: [
    ["Which term describes raw facts and figures with no context?", ["Data", "Insight", "Information", "Analytics"], 0, "Data is raw. Information adds meaning."],
    ["A store notices from sales trends that umbrellas sell out before rain and orders more ahead of forecasts. What is this?", ["A data-driven decision", "A hardware failure", "A phishing attack", "Data deletion"], 0, "Decisions based on data analysis are data-driven."],
    ["A company sells anonymized usage statistics to partners. What is this called?", ["Data monetization", "Backup", "Encryption", "Defragmentation"], 0, "Earning revenue from data is monetization."],
    ["Which three Vs describe big data?", ["Volume, velocity, variety", "Value, vault, verify", "Virtual, voice, video", "Version, view, variable"], 0, "Big data is large in volume, fast in velocity and varied."],
    ["What is the difference between data and information?", ["Information is data that has been given meaning", "They are the same", "Data is always encrypted", "Information is always numeric"], 0, "Processing and context turn data into information."],
    ["What is the goal of data analytics?", ["Find patterns and trends in data", "Erase old files", "Speed up the CPU", "Encrypt backups"], 0, "Analytics examines data to find useful patterns."],
    ["Which is an example of direct PII?", ["Passport number", "Eye colour", "ZIP code", "Height"], 0, "A passport number is issued to one person and identifies them directly."],
    ["Which is an example of indirect PII?", ["Job position and employer", "Social Security number", "Bank account number", "Login credentials"], 0, "Indirect PII is true for many people but identifies you when combined with other details."],
    ["Someone uses your stolen details to open credit cards in your name. What is this?", ["Identity fraud", "Data analytics", "Big data", "Targeted advertising"], 0, "Pretending to be you to take money or ruin your credit is identity fraud."],
    ["An email claiming to be your bank asks you to click a link and confirm your password. What should you do?", ["Call the bank yourself or use the real app", "Click the link", "Reply with your details", "Forward it to friends"], 0, "Never use links in a doubtful email. Contact the company directly."],
    ["You put items in a cart on Chrome, but the cart is empty in Safari. Why?", ["Cookies are specific to each browser", "The site is down", "Safari deleted your account", "Your computer is slow"], 0, "Browsers do not share cookies."],
    ["What are cookies?", ["Small text files that let websites track activity", "Antivirus programs", "Programs that speed up your PC", "Backup copies"], 0, "Cookies are small text files stored on your device."],
    ["Clearing your cookies will", ["Possibly fix a page display issue but not speed up your computer", "Make your computer much faster", "Delete your operating system", "Remove all viruses"], 0, "It does not affect overall performance."],
    ["A business that collects, sorts and sells data to other companies is a", ["Data broker", "Hypervisor", "Search engine", "Cloud provider"], 0, "Data brokers collect, organize and sell data."],
    ["Which of these search engines does not track what you search?", ["DuckDuckGo", "A search engine that sells your history", "A cookie", "A data broker"], 0, "DuckDuckGo, Brave Search and Swisscows are privacy-focused."],
    ["A shop shows you dog bed ads after you search for dog toys. This is", ["Targeted advertising", "A virus", "Defragmentation", "Backup"], 0, "Ads are chosen from your collected data."],
    ["Where do you find the rules on who owns data and who may use it?", ["The licensing agreement or Terms of Service", "The CPU manual", "The BIOS", "Task Manager"], 0, "Ownership depends on the licensing agreement."]
  ]
};

D.obj["5.2"] = { n: "Database concepts", d: 5, v: "#158–161",
  cards: [
    ["What is a database?", "An organized collection of data stored electronically and managed by database software."],
    ["What are databases used for?", "Storing, searching, updating and reporting on data, often for many users at once."],
    ["Flat file vs database?", "A flat file is a simple single table, like a spreadsheet or CSV. A database links multiple tables, handles many users, and keeps data consistent."],
    ["Records and fields?", "A table holds rows and columns. Each row is a record, and each column is a field."],
    ["What is data availability?", "Being able to reach the data when it is needed. Redundancy, backups and replication improve it."],
    ["Local vs cloud database storage?", "Local storage is on your own server. Cloud storage is hosted by a provider and reachable over the internet, with easy scaling."],
    ["Four features of a database?", "Centralized access, security (permission levels), recovery (DBAs restore backups) and scalability (billions of records)."],
    ["What is a DBMS?", "Database management system: the software between the data and its users. Consumer: Microsoft Access. Enterprise: MySQL, Oracle, SQL Server."],
    ["What does CRUD stand for?", "Create, read, update, delete. A DBMS does these in real time, and every user sees the changes."],
    ["When is a flat file enough?", "For small or medium data with few users, such as a spreadsheet or CSV."],
    ["Why does a database beat a spreadsheet?", "Speed, backup and recovery, forced data types (a phone field takes numbers only), concurrent use, security and scalability. Spreadsheets lock the file; online sheets allow only about 100 users."],
    ["Import vs manual input?", "Importing is fast and accurate. Typing data in by hand is slow and error-prone."],
    ["Query vs report?", "A query (SQL) asks questions and can add, update or delete data across tables. A report is a readable summary, often with graphs, that shows patterns."],
    ["What do forms do?", "Give users a structured screen for entering data, which reduces mistakes."],
    ["What is a constraint?", "A rule on a field. NOT NULL means it cannot be left blank; others force a format."],
    ["Offline vs online database?", "Offline has no internet connection, so lower attack risk. Online can be reached from anywhere."],
    ["Local vs cloud database trade-offs?", "Local: on your own network, faster, controlled by IT. Cloud: managed by a provider, about 99.9% availability, scalable, costs more."]
  ],
  quiz: [
    ["In a table, what is a single row called?", ["Record", "Field", "Key", "Query"], 0, "A row is a record."],
    ["In a table, what is a column called?", ["Field", "Record", "Index card", "Table"], 0, "A column is a field."],
    ["A CSV file with all data in one table is which of these?", ["Flat file", "Relational database", "Cloud service", "Query language"], 0, "A single table of data is a flat file."],
    ["Which advantage does a database have over a spreadsheet when many people edit data?", ["Handles many users and keeps data consistent", "It never needs backups", "It is always free", "It cannot be searched"], 0, "Databases are built for many concurrent users."],
    ["How can an organization improve data availability?", ["Use redundancy and backups", "Delete old data daily", "Disable the network", "Use only one server and no backup"], 0, "Redundancy keeps data accessible if a component fails."],
    ["What does CRUD stand for?", ["Create, read, update, delete", "Copy, run, undo, deploy", "Compile, read, upload, debug", "Cache, route, update, download"], 0, "These are the four basic database operations."],
    ["Which DBMS is aimed at consumers rather than enterprises?", ["Microsoft Access", "Oracle", "SQL Server", "MySQL"], 0, "Oracle, SQL Server and MySQL are enterprise systems."],
    ["A phone number field refuses letters. Which database advantage is this?", ["Forced data types", "Scalability", "Recovery", "Reporting"], 0, "Databases enforce the type of data in each field."],
    ["A field marked NOT NULL means", ["It cannot be left blank", "It must be a number", "It is hidden", "It can be deleted"], 0, "NOT NULL is a constraint."],
    ["Which is the fastest and most accurate way to load 10,000 customer records?", ["Import them", "Type them by hand", "Print and scan them", "Email them"], 0, "Manual input is slow and error-prone."],
    ["A manager wants a chart of sales by month. What should you create?", ["A report", "A constraint", "A form", "A primary key"], 0, "Reports summarize data in readable form."],
    ["Which tool reduces data entry mistakes?", ["A form", "A report", "A flat file", "A cache"], 0, "Forms guide users through entering data."],
    ["What is a benefit of an offline database?", ["Lower risk of attack", "Access from anywhere", "Unlimited users", "Automatic cloud backup"], 0, "With no internet connection there is less exposure."],
    ["About how available is a cloud database?", ["99.9%", "50%", "75%", "100% guaranteed forever"], 0, "Cloud providers offer high availability, but cost more."]
  ]
};

D.obj["5.3"] = { n: "Database structures", d: 5, v: "#162–164",
  cards: [
    ["Structured data?", "Fits a fixed layout of rows and columns, such as an SQL table."],
    ["Semi-structured data?", "Has some organization through tags or keys but no fixed table: JSON and XML."],
    ["Unstructured data?", "Has no predefined format: emails, photos, videos, documents, social media posts."],
    ["Relational database?", "Stores data in tables with rows and columns, linked by keys, and queried with SQL. Examples: MySQL, PostgreSQL, SQL Server."],
    ["Primary key?", "A field whose value uniquely identifies each record in a table."],
    ["Foreign key?", "A field in one table that refers to the primary key of another table, creating the link."],
    ["Non-relational (NoSQL) database?", "Does not use fixed tables. Stores documents, key-value pairs, graphs or wide columns. Flexible and easy to scale. Example: MongoDB."],
    ["Entity, attribute, relationship?", "An entity is a real thing (customer, product). An attribute is a detail of it (name, price). A relationship links two entities (a sale)."],
    ["Is a record always unique?", "Yes. A record is a row about one entity and is always unique."],
    ["Which database suits which data shape (guide examples)?", "Structured data (a library catalog) suits a relational database. Semi-structured data (animals sharing some keys but not all) suits key-value. Non-structured data (journals, photos, telegrams) can be given structure with XML tags."],
    ["What does NoSQL stand for?", "Not only SQL. No rows and columns, and query languages suited to the data."],
    ["What is an RDBMS?", "A relational database management system: it manages relational tables."],
    ["How do you compare database systems?", "On capacity, scalability, speed and support."],
    ["Key-value database?", "Each unique key maps to a value of any type. Fast, simple and easy to grow; used as an app cache and for game scores. There is no search, so you must know the key."],
    ["Document database?", "Stores flexible JSON or XML documents (inventory, blog posts). One field can hold several items, and documents in one collection can have different fields."],
    ["What is a schema?", "The blueprint of a database."],
    ["Conceptual, logical, physical schema?", "Conceptual: what (entities, attributes, relationships). Logical: how (adds keys, not tied to a product). Physical: the exact build in one DBMS on real hardware."],
    ["Rules for a primary key?", "Unique, never blank and never changes. It tells apart four customers all named Michael Smith."],
    ["One-to-one vs one-to-many?", "One-to-one: one student has one gifted-program entry. One-to-many: one student has five yearly enrollment records."]
  ],
  quiz: [
    ["JSON data is best described as what?", ["Semi-structured", "Fully structured only", "Unstructured only", "Encrypted"], 0, "JSON uses keys and values without a fixed table layout."],
    ["Photos and videos are examples of which kind of data?", ["Unstructured", "Structured", "Relational", "Key"], 0, "They have no predefined row and column format."],
    ["What does a primary key do?", ["Uniquely identifies each record in a table", "Encrypts the table", "Links to another database", "Deletes duplicates automatically"], 0, "A primary key is unique for each row."],
    ["What does a foreign key do?", ["Links a record to a record in another table", "Identifies the database administrator", "Backs up the table", "Sorts the data"], 0, "It refers to another table's primary key."],
    ["Which language is used to query relational databases?", ["SQL", "HTML", "Bash", "Assembly"], 0, "Relational databases are queried with SQL."],
    ["Which database type stores flexible documents or key-value pairs rather than fixed tables?", ["Non-relational (NoSQL)", "Relational", "Flat file only", "Optical"], 0, "NoSQL databases are flexible and scale out."],
    ["Which kind of data suits a relational database best?", ["Data with a fixed, well-defined structure", "Random video clips", "Hand-drawn pictures", "Voice recordings only"], 0, "Relational databases excel with structured data."],
    ["In a store database, a customer's name is", ["An attribute", "An entity", "A relationship", "A schema"], 0, "The customer is the entity; the name describes it."],
    ["What does NoSQL stand for?", ["Not only SQL", "No SQL ever", "New SQL", "Network SQL"], 0, "NoSQL databases use query languages suited to their data."],
    ["Which database stores game high scores by a unique key and has no search?", ["Key-value", "Relational", "Flat file", "Document only"], 0, "You must know the key to get the value."],
    ["Blog posts stored as JSON documents with different fields suit which database?", ["Document database", "Key-value", "Flat file", "Spreadsheet"], 0, "Documents in a collection can have different fields."],
    ["What is a database schema?", ["Its blueprint", "A backup", "A report", "A user account"], 0, "It is designed in conceptual, logical and physical models."],
    ["Which schema model is the exact build in one DBMS on real hardware?", ["Physical", "Conceptual", "Logical", "Relational"], 0, "Conceptual is what, logical is how, physical is the real build."],
    ["Which schema model adds keys but is not tied to a product?", ["Logical", "Physical", "Conceptual", "Flat"], 0, "The logical model describes how, independent of any DBMS."],
    ["Four customers are named Michael Smith. What tells them apart?", ["The primary key", "The foreign key", "The font", "The report"], 0, "A primary key is unique, never blank and never changes."],
    ["One student has five yearly enrollment records. Which relationship is this?", ["One-to-many", "One-to-one", "Many-to-none", "Flat"], 0, "One record links to many records in another table."],
    ["Which factors does the guide use to compare database systems?", ["Capacity, scalability, speed and support", "Colour, font, logo", "Screen size and RAM", "Price only"], 0, "These help choose the right DBMS."]
  ]
};

D.obj["5.4"] = { n: "Data backup concepts", d: 5, v: "#165",
  cards: [
    ["What is a backup?", "A separate copy of data kept so you can restore it after loss, damage or deletion."],
    ["What should you back up?", "Personal files, photos, email, application data and databases, and the operating system and settings."],
    ["File backup vs system image?", "A file backup copies chosen files. A system image copies the whole drive including the OS, so you can restore everything."],
    ["Where can backups go?", "Local (external drive or NAS), cloud (offsite), or both."],
    ["What is the 3-2-1 rule?", "Keep 3 copies of your data, on 2 different kinds of media, with 1 copy offsite."],
    ["Why store a copy offsite?", "A fire, flood or theft that destroys the originals will not destroy the offsite copy."],
    ["Best habits?", "Automate backups and test restores regularly. A backup you have never restored is a guess."],
    ["Is file syncing a backup?", "Not really. Sync can copy a deletion or ransomware change to every device."],
    ["Is moving files to a USB stick a backup?", "No. A backup is a copy kept in another place. Moving leaves only one copy."],
    ["What should you back up first?", "Your own files. The OS and apps can be reinstalled; back up app customizations separately."],
    ["Where should you keep your files?", "In the standard folders (Documents, Pictures, Desktop), not a custom folder at the root of C:, so backup tools find them."],
    ["Full vs incremental backup?", "A full backup (such as a bootable disk image) copies everything. An incremental copies only what was added or changed since the last backup."],
    ["What do you need to restore from incremental backups?", "The last full backup plus every incremental backup made after it."],
    ["Which local media suits which backup?", "A flash drive or SD card is fine for files. An external hard drive is best for a full system image (Acronis, Clonezilla)."],
    ["Built-in backup tools?", "Apple Time Machine on macOS and Windows Backup on Windows."],
    ["Cloud backup pros and cons?", "Pros: offsite, flexible, easy to grow. Cons: needs bandwidth and reliable internet, and restoring is slower."],
    ["Name cloud backup services.", "OneDrive (built into File Explorer), Dropbox, Google, Apple and Amazon. Carbonite backs up chosen folders automatically."],
    ["How fast can a company laptop be restored from OneDrive?", "A new laptop syncs back in about 30 minutes."],
    ["Where do deleted files go first?", "The Recycle Bin (Windows) or Trash (macOS), until it is emptied."],
    ["How do you delete a file permanently?", "Shift+Delete on Windows, Option+Command+Delete on a Mac."],
    ["Can you restore an uninstalled app?", "A Mac app dragged to the Trash can be restored. A Windows app uninstalled in Settings cannot."],
    ["How do you test backups?", "Check the log files for errors, run backups outside working hours, confirm all the data is included, and test a restore to a different folder."]
  ],
  quiz: [
    ["What does the 3-2-1 backup rule recommend?", ["3 copies, 2 media types, 1 offsite", "3 drives, 2 passwords, 1 cloud", "3 days, 2 weeks, 1 month", "1 copy, 2 locations, 3 users"], 0, "Three copies, two media types, one offsite."],
    ["Why keep at least one backup offsite?", ["It survives a fire, flood or theft at the main site", "It is faster", "It uses less storage", "It removes the need for passwords"], 0, "Offsite copies protect against local disasters."],
    ["Which backup type lets you restore an entire computer including the OS?", ["System image", "A single document copy", "A bookmark export", "A printed file"], 0, "A system image captures the whole drive."],
    ["How can you be sure a backup works?", ["Test a restore periodically", "Check the file size once", "Copy it to the same drive", "Delete the original"], 0, "Only a test restore proves the backup is usable."],
    ["Why is file syncing not a full backup?", ["Deletions and bad changes are copied to all devices", "It is slower", "It uses encryption", "It needs a printer"], 0, "A synced mistake is a mistake everywhere."],
    ["A user moves all their photos to a USB stick and deletes them from the PC. Is this a backup?", ["No, there is still only one copy", "Yes", "Only if the stick is new", "Only on Macs"], 0, "A backup is a copy kept in another place."],
    ["What should you back up first?", ["Your own files", "The operating system", "Installed apps", "The Recycle Bin"], 0, "The OS and apps can be reinstalled."],
    ["Which backup copies only what changed since the last backup?", ["Incremental", "Full", "System image", "Mirror"], 0, "Start with a full backup, then add incrementals."],
    ["To restore from incremental backups, you need", ["The last full backup plus every incremental after it", "Only the newest incremental", "Only the first incremental", "Nothing"], 0, "Each incremental only holds the changes."],
    ["Which built-in tool backs up a Mac?", ["Time Machine", "Windows Backup", "Carbonite", "Clonezilla"], 0, "Windows has Windows Backup."],
    ["Which is the best local choice for a full system image?", ["An external hard drive", "An SD card", "A DVD", "Email"], 0, "Tools like Acronis and Clonezilla write images to external drives."],
    ["What is a drawback of cloud backup?", ["It needs reliable internet and restores more slowly", "It is never offsite", "It cannot grow", "It only works on Linux"], 0, "Bandwidth matters for cloud backups."],
    ["Which key combination deletes a file permanently in Windows?", ["Shift+Delete", "Ctrl+C", "Alt+Tab", "Ctrl+Z"], 0, "On a Mac it is Option+Command+Delete."],
    ["Which is a good way to test a backup?", ["Restore it to a different folder", "Overwrite the original files", "Delete the log files", "Run it during peak hours"], 0, "Also check logs and confirm all data is included."],
    ["Which service backs up chosen folders to the cloud automatically?", ["Carbonite", "Clonezilla", "Device Manager", "Task Scheduler"], 0, "Carbonite is a cloud backup service."]
  ]
};

D.rev[5] = [
  ["What is information in the data-information-insight chain?", ["Data with context and meaning", "Raw numbers only", "A backup", "An encrypted file"], 0, "Information is data that has been given meaning.", "5.1"],
  ["A retailer analyzes sales to decide what to stock. This is which concept?", ["Data-driven decision making", "Data deletion", "Phishing", "Virtualization"], 0, "Decisions based on data analysis are data-driven.", "5.1"],
  ["Which describes big data?", ["Very large, fast and varied datasets", "A small spreadsheet", "A type of RAM", "A backup method"], 0, "Volume, velocity and variety.", "5.1"],
  ["In a database table, columns are called what?", ["Fields", "Records", "Keys", "Views"], 0, "Columns are fields, rows are records.", "5.2"],
  ["Why choose a database over a flat file?", ["Multiple users, links between tables and consistent data", "Flat files are always faster", "Databases need no software", "Databases cannot store text"], 0, "Databases handle many users and relationships.", "5.2"],
  ["What makes a record unique in a table?", ["Its primary key", "Its foreign key", "Its font", "Its file size"], 0, "A primary key uniquely identifies each record.", "5.3"],
  ["Which type of data is JSON?", ["Semi-structured", "Unstructured", "Optical", "Encrypted"], 0, "JSON uses keys without a fixed table layout.", "5.3"],
  ["Which kind of database would you choose for a rigid, table-based system queried with SQL?", ["Relational", "Document-only NoSQL", "Flat text file only", "None"], 0, "Relational databases use tables and SQL.", "5.3"],
  ["What does NoSQL generally offer?", ["Flexible structure and easy scaling", "A fixed schema only", "No data storage", "No queries at all"], 0, "NoSQL stores flexible data and scales well.", "5.3"],
  ["Which backup rule uses three copies, two media and one offsite?", ["3-2-1", "1-1-1", "2-2-2", "5-4-3"], 0, "That is the 3-2-1 rule.", "5.4"],
  ["What proves that a backup will work?", ["A successful test restore", "A large file size", "A recent date", "A green icon"], 0, "Test restores prove the backup.", "5.4"],
  ["A fire destroys the office. Which backup survives?", ["The offsite cloud copy", "The copy on the same desk", "The USB stick in the drawer", "The server in the same room"], 0, "Offsite copies are protected from site-wide disasters.", "5.4"],
  ["Which software sits between the data and the users of a database?", ["DBMS", "BIOS", "VPN", "CSV"], 0, "A DBMS handles create, read, update and delete.", "5.2"],
  ["A constraint called NOT NULL means", ["The field cannot be blank", "The field is a number", "The table is hidden", "The data is encrypted"], 0, "Constraints are rules on fields.", "5.2"],
  ["Which database type maps a unique key to a value and is used as an app cache?", ["Key-value", "Relational", "Flat file", "Spreadsheet"], 0, "There is no search; you must know the key.", "5.3"],
  ["Which schema model describes only what the database holds (entities, attributes, relationships)?", ["Conceptual", "Logical", "Physical", "Incremental"], 0, "Logical adds how; physical is the real build.", "5.3"],
  ["Which backup type needs the last full backup plus all later ones to restore?", ["Incremental", "Full", "System image", "Clone"], 0, "Each incremental holds only changes.", "5.4"],
  ["Where do deleted Windows files go first?", ["The Recycle Bin", "OneDrive", "The BIOS", "RAM"], 0, "Shift+Delete skips the Recycle Bin.", "5.4"]
];

D.ex.c8 = { day: 15, lbl: "Days 15–16", title: "Days 15–16 exercises",
  intro: "Work on paper first, then check.",
  sections: [
    { h: "Primary and foreign keys (5.3)", items: [
      ["Sketch two tables, Customers and Orders, that link through a key.", "Customers: CustomerID (primary key), Name, Email. Orders: OrderID (primary key), CustomerID (foreign key pointing to Customers), Date, Total. Each order belongs to one customer, and one customer can have many orders."]
    ] },
    { h: "Backups (5.4)", items: [
      ["Where would you keep backups of your own files, and why?", "Follow 3-2-1: the original, a copy on an external drive at home, and a cloud or offsite copy. Different media protects against drive failure, and offsite protects against fire and theft. Test a restore now and then."]
    ] },
    { h: "Confidentiality, integrity or availability? (6.1)", intro: "Type confidentiality, integrity or availability.", items: [
      ["Encrypting a laptop's drive", "Confidentiality: only authorized people can read the data.", ["confidentiality"]],
      ["Using a hash to detect that a file changed", "Integrity: the data has not been altered.", ["integrity"]],
      ["Running a backup web server so the site stays up", "Availability: the service stays reachable.", ["availability"]],
      ["Requiring a password to open the payroll file", "Confidentiality.", ["confidentiality"]],
      ["Using a digital signature to show an email was not modified", "Integrity.", ["integrity"]],
      ["A UPS that keeps a server running during an outage", "Availability.", ["availability"]],
      ["Limiting who can view HR records with permissions", "Confidentiality.", ["confidentiality"]],
      ["Checking a download's checksum against the published one", "Integrity.", ["integrity"]],
      ["DDoS protection for a website", "Availability.", ["availability"]],
      ["Shredding printed customer records", "Confidentiality.", ["confidentiality"]]
    ] }
  ],
  links: [["Quiz 5.1", "q5-1"], ["Quiz 5.2", "q5-2"], ["Quiz 5.3", "q5-3"], ["Quiz 5.4", "q5-4"], ["Quiz 6.1", "q6-1"]]
};
