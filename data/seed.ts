// SEED DATA
import { getDb, initDb } from "../lib/db";

export function seedDatabase() {
  const db = getDb();
  initDb();

  db.exec("DELETE FROM completed_courses");
  db.exec("DELETE FROM sections");
  db.exec("DELETE FROM course_availability");
  db.exec("DELETE FROM program_requirements");
  db.exec("DELETE FROM students");
  db.exec("DELETE FROM courses");

  const insertStudent = db.prepare(`INSERT INTO students (email, password, name, student_id, major, current_semester) VALUES (?, ?, ?, ?, ?, ?)`);
  
  // Semester should match courses completed
  const students = [
    ["alex.chen@ufv.ca", "demo123", "Alex Chen", "300123456", "Computing Science Major", 2], // Only 5 courses = semester 2
    ["jordan.lee@ufv.ca", "demo123", "Jordan Lee", "300234567", "Computing Science Major", 4],
    ["taylor.wong@ufv.ca", "demo123", "Taylor Wong", "300345678", "Computer Information Systems Degree", 2],
    ["casey.kim@ufv.ca", "demo123", "Casey Kim", "300567890", "Computer Information Systems Degree", 1]
  ];
  students.forEach(s => insertStudent.run(...s));

  const insertCourse = db.prepare(`INSERT INTO courses (subject, course_number, course_name, credits, description, prerequisites, department) VALUES (?, ?, ?, ?, ?, ?, ?)`);
  
  const courses = [
    // COMP - Full program
    ["COMP","120","Computing for the Sciences",3,"Intro to computing and programming for science applications", null, "Computing Science"],
    ["COMP","125","Principles of Computing",3,"Fundamental concepts of computing, logic, data representation, and simple assembler", null, "Computing Science"],
    ["COMP","150","Introduction to Programming",4,"Intro to programming: variables, control flow, collections, recursion, and objects", null, "Computing Science"],
    ["COMP","152","Introduction to Structured Programming",4,"Structured programming, algorithms, top-down design, numeric and scientific applications", null, "Computing Science"],
    ["COMP","155","Object-oriented Programming",4,"Object-oriented programming and design using modern languages","COMP 150 or COMP 152","Computing Science"],
    ["COMP","230","Databases and Database Management Systems",3,"Relational databases, data modeling, SQL, and normalization","COMP 155","Computing Science"],
    ["COMP","251","Data Structures and Algorithms",4,"Abstract data types, trees, graphs, and algorithm efficiency","COMP 125, COMP 155, MATH 125","Computing Science"],
    ["COMP","256","Introduction to Machine Architecture",3,"Digital circuits, machine architecture, and assembly programming","COMP 125, COMP 150 or COMP 152","Computing Science"],
    ["COMP","298","Special Topics in Computing",3,"Intro-level special topics such as AI, big data, VR, etc.", null, "Computing Science"],
    ["COMP","299","Directed Studies in Computing",3,"Individually directed study of an introductory computing topic", null, "Computing Science"],
    ["COMP","325","Malicious Software and Attack Prevention",3,"Software vulnerabilities and attack techniques such as buffer overflows","COMP 155 or CIS 221","Computing Science"],
    ["COMP","331","Data Quality",3,"Data quality issues, cleaning, integrity, privacy, and data warehousing","COMP 230, STAT 106 or STAT 270 or STAT 271","Computing Science"],
    ["COMP","340","Operating Systems",3,"Operating system architecture and system programming (e.g., UNIX/Linux)","COMP 251","Computing Science"],
    ["COMP","350","User Interface Design and Programming",3,"User-centred UI design and graphical interface programming","COMP 251","Computing Science"],
    ["COMP","351","Advanced Website Programming",3,"Client/server web programming, web services, security, DB connectivity","COMP 251","Computing Science"],
    ["COMP","359","Design and Analysis of Algorithms",3,"Advanced algorithm design and analysis with mathematical rigor","COMP 251, MATH 125 or MATH 225, STAT 106 or STAT 270","Computing Science"],
    ["COMP","360","Computer Graphics",3,"Computer graphics hardware, lighting, texturing, and geometric modeling","COMP 251","Computing Science"],
    ["COMP","361","Introduction to Robotics",3,"Programming autonomous robots for sensing, navigation, and planning","COMP 251","Computing Science"],
    ["COMP","370","Software Engineering",3,"Software life-cycle, OO and classical software engineering, UML","COMP 251, CIS 270","Computing Science"],
    ["COMP","371","Object Oriented Modeling and Design",3,"Requirements modeling and OO design using UML","CIS 270, COMP 230, COMP 251","Computing Science"],
    ["COMP","380","Introduction to Artificial Intelligence",3,"Core AI techniques: knowledge representation, reasoning, and rule-based systems","COMP 251, STAT 106 or STAT 270","Computing Science"],
    ["COMP","381","Introduction to Machine Learning",3,"Machine learning methods and programming for data-driven applications","COMP 251, STAT 106 or STAT 270","Computing Science"],
    ["COMP","382","Language, Computation and Machines",3,"Formal languages, automata, and abstract machines","COMP 251, MATH 225","Computing Science"],
    ["COMP","386","Software Development Best Practices",3,"Tools, workflows, QA, style, and professional development practices","COMP 359 or MATH 343, COMP 370 or COMP 371","Computing Science"],
    ["COMP","390","Data Communications",3,"Data communication concepts, OSI/TCP-IP layers, protocols, performance","MATH 125, CIS 291 or CIS 292 or COMP 251, STAT 106 or STAT 270","Computing Science"],
    ["COMP","398","Special Topics in Advanced Computing",3,"Advanced special topics such as ML, cybersecurity, cloud, or quantum","15 credits of 200-level or higher COMP/CIS","Computing Science"],
    ["COMP","399","Directed Studies in Advanced Computing",3,"Individually directed study in advanced computing topics","15 credits of 200-level or higher COMP/CIS","Computing Science"],
    ["COMP","420","Computers and Society",3,"Ethical, legal, social, and economic issues in computing","12 credits of 300-level CIS or COMP","Computing Science"],
    ["COMP","430","Advanced Database Topics",3,"Advanced database administration, indexing, performance, warehousing, and mining","COMP 230, COMP 251","Computing Science"],
    ["COMP","431","Data Mining",3,"Data exploration, classification, association rules, clustering, anomaly detection","COMP 230, STAT 271, COMP 331 or STAT 331","Computing Science"],
    ["COMP","440","Project in Computing Science",3,"Capstone project under faculty supervision","15 credits of 300-level COMP","Computing Science"],
    ["COMP","445","Web Server Installation and Maintenance",3,"Installing, maintaining, and securing web servers","CIS 341 or COMP 390","Computing Science"],
    ["COMP","455","Extreme Computing",3,"Distributed and cluster computing for big-data problems (e.g., MapReduce)","COMP 251","Computing Science"],
    ["COMP","481","Functional and Logic Programming",3,"Functional and logic programming paradigms and their theory","COMP 251","Computing Science"],
    ["COMP","482","Natural Language Processing",3,"Algorithms for analyzing and generating human language","STAT 106 or STAT 270, COMP 251 or LING 101","Computing Science"],
    ["COMP","486","Practicum",3,"Workplace experience as a junior software developer","COMP 359 or MATH 343, COMP 370 or COMP 371","Computing Science"],
    ["COMP","490","Network Security and Cryptography",3,"Crypto, authentication, and network security protocols","COMP 390, STAT 106 or STAT 270","Computing Science"],


    //CIS - Full Program
    ["CIS","100","Introduction to Computers and Digital Technologies",3,"Intro to digital technology concepts", null, "Computer Information Systems"],
    ["CIS","110","Computerized Business Applications and MIS",3,"Business software and MIS fundamentals", null, "Computer Information Systems"],
    ["CIS","145","Web Publishing",3,"Web publishing and design basics", null, "Computer Information Systems"],
    ["CIS","190","Systems Hardware Concepts",3,"Computer hardware fundamentals", null, "Computer Information Systems"],
    ["CIS","192","Introduction to Networking",4,"Networking fundamentals","CIS 190", "Computer Information Systems"],
    ["CIS","221","Principles of Information Systems Security",4,"Information security principles","COMP 150, CIS 192", "Computer Information Systems"],
    ["CIS","224","Wireless LANs in the Enterprise",4,"Enterprise wireless networking","CIS 192", "Computer Information Systems"],
    ["CIS","245","Intermediate Web Programming",4,"Advanced web programming","CIS 145, COMP 150", "Computer Information Systems"],
    ["CIS","270","Systems Analysis and Design",3,"Systems analysis, modelling, and design","COMP 155, ENGL 105", "Computer Information Systems"],
    ["CIS","285","End User Training and Support",3,"Technical support and training","CIS 190, CIS 192, COMP 150, ENGL 105", "Computer Information Systems"],
    ["CIS","291","Networking Theory and Applications",4,"Intermediate networking","CIS 190, CIS 192", "Computer Information Systems"],
    ["CIS","292","Wide Area Networking",4,"WAN concepts and configuration","CIS 192", "Computer Information Systems"],
    ["CIS","321","Networking Security Architecture",4,"Network security architecture","CIS 292", "Computer Information Systems"],
    ["CIS","341","System Administration",3,"System administration concepts","CIS 291", "Computer Information Systems"],
    ["CIS","385","Project Management",3,"IT and systems project management","CIS 270", "Computer Information Systems"],
    ["CIS","386","Human Computer Interaction",3,"Human–computer interaction principles","CIS 285", "Computer Information Systems"],
    ["CIS","392","Internetworking",4,"Advanced internetworking concepts","CIS 292", "Computer Information Systems"],
    ["CIS","394","High Availability Networks",4,"High-availability network design","CIS 292", "Computer Information Systems"],
    ["CIS","395","Virtualization and Cloud Infrastructure",3,"Virtualization and cloud systems","CIS 291", "Computer Information Systems"],
    ["CIS","440","Project",3,"Capstone project", "CIS 385", "Computer Information Systems"],
    ["CIS","480","Decision Support Systems",3,"Decision support and analytics","COMP 251, STAT 106", "Computer Information Systems"],
    ["CIS","485","Ethics and Issues in Information Systems",3,"Ethics and management issues in IS","CIS 385", "Computer Information Systems"],
    ["CIS","495","Advanced Topics in Computer Systems",3,"Advanced computer systems topics","9 upper-level CIS/COMP credits", "Computer Information Systems"],
    ["CIS","496","Advanced Topics in Computer Applications",3,"Advanced applications topics","9 upper-level CIS/COMP credits", "Computer Information Systems"],
    ["CIS","497","Advanced Topics in Information Security",3,"Advanced information security topics","9 upper-level CIS/COMP credits", "Computer Information Systems"],
    
    // MATH
    ["MATH","111","Calculus I",4,"Limits, derivatives, applications of derivatives, optimization, parametric & polar functions",null,"Mathematics"],
    ["MATH","112","Calculus II",4,"Integral calculus: definite integrals, antiderivatives, applications of integration (area, volume, growth/decay, etc.)","MATH 111","Mathematics"],
    ["MATH","125","Introduction to Discrete Mathematics",4,"Sets, logic, combinatorics, and graphs for discrete math and computer science applications",null,"Mathematics"],
    ["MATH","221","Linear Algebra",3,"Systems of linear equations, matrix algebra, vector spaces, linear transformations, and eigenvalues","MATH 112","Mathematics"],
    ["MATH","225","Topics in Discrete Mathematics",3,"Combinatorial structures such as graphs, trees, generating functions, and recurrence relations","MATH 112","Mathematics"],
    
    //STAT
    ["STAT","106","Statistics I",4,"Introductory descriptive statistics, probability, estimation, hypothesis testing, correlation, regression, and one-way ANOVA",null,"Mathematics & Statistics"],
    ["STAT","270","Introduction to Probability and Statistics",4,"Calculus-based statistics covering probability, random variables, sampling distributions, confidence intervals, and hypothesis tests","MATH 112","Mathematics & Statistics"],

    //CMNS
    ["CMNS","251","Professional Report Writing",3,"Professional writing skills for workplace reports, focusing on audience analysis, research, revision, and effective document design","ENGL 105","Communications"],
    // Core requirements
    ["ENGL","105","Academic Writing",3,"Writing skills",null,"English"],
    ["ENGL","110","University Writing",3,"Essay writing",null,"English"],
    ["PHYS","111","Physics I",4,"Mechanics","MATH 111","Physics"],
    ["PHYS","112","Physics II",4,"Electricity","PHYS 111","Physics"],
    
    // Electives for choices
    ["PSYC","100","Intro Psychology",3,"Psychology basics",null,"Psychology"],
    ["PSYC","210","Social Psychology",3,"Social behavior","PSYC 100","Psychology"],
    ["HIST","101","World History",3,"Historical events",null,"History"],
    ["HIST","201","Modern History",3,"20th century","HIST 101","History"],
    ["PHIL","100","Critical Thinking",3,"Logic",null,"Philosophy"],
    ["PHIL","200","Ethics",3,"Moral philosophy","PHIL 100","Philosophy"],
    ["ECON","101","Microeconomics",3,"Economic principles",null,"Economics"],
    ["ECON","201","Macroeconomics",3,"Economic systems","ECON 101","Economics"],
    ["GEOG","101","Human Geography",3,"Geography",null,"Geography"],
    ["GEOG","201","Physical Geography",3,"Earth science","GEOG 101","Geography"],
    ["ART","100","Visual Arts",3,"Art appreciation",null,"Art"],
    ["MUS","100","Music Theory",3,"Music basics",null,"Music"],
    ["THTR","110","Theatre Arts",3,"Drama",null,"Theatre"],
    ["SOCI","100","Sociology",3,"Society",null,"Sociology"],
    ["ANTH","100","Anthropology",3,"Human culture",null,"Anthropology"],
    ["BIOL","111","General Biology",4,"Life sciences",null,"Biology"],
    ["CHEM","110","General Chemistry",4,"Chemistry basics",null,"Chemistry"]
  ];
  courses.forEach(c => insertCourse.run(...c));

  const insertSection = db.prepare(`INSERT INTO sections (subject, course_number, section_number, semester, instructor, days, start_time, end_time, room, campus) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`);
  
  // Sections for Winter 2025
  const sections = [
    //COMP Sections
    ["COMP","120","A01","Winter2025","Dr. Adams","MWF","08:30","09:20","A210","Abbotsford"],
    ["COMP","125","A01","Winter2025","Dr. Baker","TuTh","09:00","10:20","A212","Abbotsford"],
    ["COMP","125","B01","Winter2025","Dr. Baker","TuTh","14:30","15:50","A213","Abbotsford"],
    ["COMP","150","A01","Winter2025","Dr. Chen","MWF","09:30","10:20","A214","Abbotsford"],
    ["COMP","150","B01","Winter2025","Dr. Chen","MWF","13:30","14:20","A215","Abbotsford"],
    ["COMP","152","A01","Winter2025","Dr. Diaz","TuTh","11:30","12:50","A216","Abbotsford"],
    ["COMP","152","B01","Winter2025","Dr. Diaz","TuTh","16:00","17:20","A217","Abbotsford"],
    ["COMP","155","B01","Winter2025","Dr. Evans","MWF","15:00","15:50","A219","Abbotsford"],
    ["COMP","155","A01","Winter2025","Dr. Evans","MWF","11:00","11:50","A218","Abbotsford"],
    ["COMP","230","A01","Winter2025","Dr. Fox","TuTh","13:00","14:20","A220","Abbotsford"],
    ["COMP","230","B01","Winter2025","Dr. Fox","TuTh","08:30","09:50","A221","Abbotsford"],
    ["COMP","251","C01","Winter2025","Dr. Gray","MWF","16:00","16:50","A223","Abbotsford"],
    ["COMP","251","B01","Winter2025","Dr. Gray","MWF","10:30","11:20","A222","Abbotsford"],
    ["COMP","256","B01","Winter2025","Dr. Hart","TuTh","15:30","16:50","A224","Abbotsford"],
    ["COMP","256","C01","Winter2025","Dr. Hart","TuTh","12:30","13:50","A225","Abbotsford"],
    ["COMP","298","A01","Winter2025","Dr. Irwin","TuTh","10:30","11:50","A226","Abbotsford"],
    ["COMP","299","A01","Winter2025","Dr. James","MWF","14:30","15:20","A228","Abbotsford"],
    ["COMP","325","A01","Winter2025","Dr. Khan","MWF","12:00","12:50","A230","Abbotsford"],
    ["COMP","331","A01","Winter2025","Dr. Lewis","TuTh","09:00","10:20","A232","Abbotsford"],
    ["COMP","340","B01","Winter2025","Dr. Miller","MWF","13:30","14:20","A234","Abbotsford"],
    ["COMP","350","A01","Winter2025","Dr. Nelson","TuTh","14:30","15:50","A236","Abbotsford"],
    ["COMP","351","A01","Winter2025","Dr. Owen","MWF","15:00","15:50","A238","Abbotsford"],
    ["COMP","359","A01","Winter2025","Dr. Patel","TuTh","11:00","12:20","A240","Abbotsford"],
    ["COMP","360","B01","Winter2025","Dr. Quinn","MWF","08:30","09:20","A242","Abbotsford"],
    ["COMP","361","A01","Winter2025","Dr. Reid","TuTh","16:00","17:20","A244","Abbotsford"],
    ["COMP","370","B01","Winter2025","Dr. Singh","TuTh","13:00","14:20","A246","Abbotsford"],
    ["COMP","371","A01","Winter2025","Dr. Taylor","MWF","10:00","10:50","A248","Abbotsford"],
    ["COMP","380","A01","Winter2025","Dr. Underwood","TuTh","12:30","13:50","A250","Abbotsford"],
    ["COMP","381","A01","Winter2025","Dr. Verma","MWF","09:30","10:20","A252","Abbotsford"],
    ["COMP","382","A01","Winter2025","Dr. Wilson","TuTh","15:00","16:20","A254","Abbotsford"],
    ["COMP","386","A01","Winter2025","Dr. Xu","MWF","11:30","12:20","A256","Abbotsford"],
    ["COMP","390","A01","Winter2025","Dr. Young","TuTh","10:30","11:50","A258","Abbotsford"],
    ["COMP","398","A01","Winter2025","Dr. Zaman","MWF","14:00","14:50","A260","Abbotsford"],
    ["COMP","399","A01","Winter2025","Dr. Allen","TuTh","08:30","09:50","A262","Abbotsford"],
    ["COMP","420","A01","Winter2025","Dr. Brown","TuTh","14:00","15:20","A264","Abbotsford"],
    ["COMP","430","A01","Winter2025","Dr. Carter","MWF","13:00","13:50","A266","Abbotsford"],
    ["COMP","431","A01","Winter2025","Dr. Dyer","TuTh","16:00","17:20","A268","Abbotsford"],
    ["COMP","440","A01","Winter2025","Dr. Ellis","MWF","12:30","13:20","A270","Abbotsford"],
    ["COMP","445","A01","Winter2025","Dr. Flores","TuTh","09:00","10:20","A272","Abbotsford"],
    ["COMP","455","A01","Winter2025","Dr. Gupta","MWF","15:00","15:50","A274","Abbotsford"],
    ["COMP","481","A01","Winter2025","Dr. Hale","TuTh","11:30","12:50","A276","Abbotsford"],
    ["COMP","482","A01","Winter2025","Dr. Iqbal","MWF","10:30","11:20","A278","Abbotsford"],
    ["COMP","486","A01","Winter2025","Dr. Jackson","TuTh","13:00","14:20","A280","Abbotsford"],
    ["COMP","490","A01","Winter2025","Dr. Kim","MWF","09:00","09:50","A282","Abbotsford"],
    //CIS Sections
    ["CIS","100","A01","Winter2025","Dr. Lake","MWF","08:30","09:20","B101","Abbotsford"],
    ["CIS","110","A01","Winter2025","Dr. Moore","TuTh","10:00","11:20","B103","Abbotsford"],
    ["CIS","145","A01","Winter2025","Dr. Nash","MWF","11:00","11:50","B105","Abbotsford"],
    ["CIS","145","B01","Winter2025","Dr. Nash","TuTh","09:00","10:20","B102","Abbotsford"],
    ["CIS","190","B01","Winter2025","Dr. Ortiz","MWF","10:30","11:20","B104","Abbotsford"],
    ["CIS","190","A01","Winter2025","Dr. Ortiz","TuTh","13:00","14:20","B107","Abbotsford"],
    ["CIS","192","A01","Winter2025","Dr. Park","MWF","14:00","14:50","B109","Abbotsford"],
    ["CIS","192","B01","Winter2025","Dr. Park","TuTh","13:00","14:20","B106","Abbotsford"],
    ["CIS","221","B01","Winter2025","Dr. Reed","MWF","12:30","13:20","B108","Abbotsford"],
    ["CIS","221","A01","Winter2025","Dr. Reed","TuTh","09:00","10:20","B111","Abbotsford"],
    ["CIS","224","A01","Winter2025","Dr. Stone","MWF","12:00","12:50","B113","Abbotsford"],
    ["CIS","245","A01","Winter2025","Dr. Turner","TuTh","15:00","16:20","B115","Abbotsford"],
    ["CIS","270","A01","Winter2025","Dr. Underhill","MWF","10:00","10:50","B117","Abbotsford"],
    ["CIS","270","B01","Winter2025","Dr. Underhill","TuTh","11:30","12:50","B110","Abbotsford"],
    ["CIS","285","B01","Winter2025","Dr. Vance","MWF","14:00","14:50","B112","Abbotsford"],
    ["CIS","285","A01","Winter2025","Dr. Vance","TuTh","11:30","12:50","B119","Abbotsford"],
    ["CIS","291","A01","Winter2025","Dr. Wallace","MWF","09:30","10:20","B121","Abbotsford"],
    ["CIS","291","B01","Winter2025","Dr. Wallace","TuTh","15:00","16:20","B114","Abbotsford"],
    ["CIS","292","A01","Winter2025","Dr. Xu","TuTh","14:30","15:50","B123","Abbotsford"],
    ["CIS","321","A01","Winter2025","Dr. Young","MWF","13:00","13:50","B125","Abbotsford"],
    ["CIS","341","A01","Winter2025","Dr. Zimmerman","TuTh","16:00","17:20","B127","Abbotsford"],
    ["CIS","385","A01","Winter2025","Dr. Allen","MWF","11:30","12:20","B129","Abbotsford"],
    ["CIS","386","A01","Winter2025","Dr. Brown","TuTh","10:30","11:50","B131","Abbotsford"],
    ["CIS","392","A01","Winter2025","Dr. Clark","MWF","15:00","15:50","B133","Abbotsford"],
    ["CIS","394","A01","Winter2025","Dr. Davis","TuTh","13:00","14:20","B135","Abbotsford"],
    ["CIS","395","A01","Winter2025","Dr. Ellis","MWF","08:30","09:20","B137","Abbotsford"],
    ["CIS","440","A01","Winter2025","Dr. Fisher","TuTh","12:30","13:50","B139","Abbotsford"],
    ["CIS","480","A01","Winter2025","Dr. Green","MWF","09:00","09:50","B141","Abbotsford"],
    ["CIS","485","A01","Winter2025","Dr. Harris","TuTh","14:00","15:20","B143","Abbotsford"],
    ["CIS","495","A01","Winter2025","Dr. Irving","MWF","12:30","13:20","B145","Abbotsford"],
    ["CIS","496","A01","Winter2025","Dr. Jones","TuTh","15:30","16:50","B147","Abbotsford"],
    ["CIS","497","A01","Winter2025","Dr. King","MWF","10:30","11:20","B149","Abbotsford"],
    //MATH Sections
    ["MATH","111","A01","Winter2025","Dr. Lang","MWF","08:30","09:20","C101","Abbotsford"],
    ["MATH","111","A02","Winter2025","Dr. Lang","TuTh","08:30","09:50","C102","Abbotsford"],
    ["MATH","112","A04","Winter2025","Dr. Miles","MWF","11:30","12:20","C104","Abbotsford"],
    ["MATH","112","A03","Winter2025","Dr. Miles","TuTh","10:00","11:20","C103","Abbotsford"],
    ["MATH","125","A01","Winter2025","Dr. Novak","MWF","11:00","11:50","C105","Abbotsford"],
    ["MATH","125","A02","Winter2025","Dr. Novak","TuTh","13:00","14:20","C106","Abbotsford"],
    ["MATH","221","A02","Winter2025","Dr. Owens","MWF","09:30","10:20","C108","Abbotsford"],
    ["MATH","221","A01","Winter2025","Dr. Owens","TuTh","13:00","14:20","C107","Abbotsford"],
    ["MATH","225","A01","Winter2025","Dr. Patel","MWF","14:00","14:50","C109","Abbotsford"],
    ["MATH","225","A02","Winter2025","Dr. Patel","TuTh","15:00","16:20","C110","Abbotsford"],
    //STAT Sections
    ["STAT","106","A01","Winter2025","Dr. Quinn","TuTh","09:00","10:20","C111","Abbotsford"],
    ["STAT","270","A01","Winter2025","Dr. Ross","MWF","13:00","13:50","C113","Abbotsford"],
    ["STAT","106","A02","Winter2025","Dr. Quinn","MWF","10:00","10:50","C112","Abbotsford"],
    ["STAT","270","A02","Winter2025","Dr. Ross","TuTh","14:30","15:50","C114","Abbotsford"],
    //CMNS Sections
    ["CMNS","251","A01","Winter2025","Dr. Shaw","TuTh","11:30","12:50","D201","Abbotsford"],
    ["CMNS","251","A02","Winter2025","Dr. Shaw","MWF","13:00","13:50","D202","Abbotsford"],
    //Elective Sections
    ["ENGL","110","A01","Winter2025","Dr. White","MWF","10:00","11:00","F201","Abbotsford"],
    ["ENGL","110","A02","Winter2025","Dr. Black","TuTh","14:00","15:30","F203","Abbotsford"],
    ["PHYS","111","A01","Winter2025","Dr. Green","TuTh","09:00","10:30","G101","Abbotsford"],
    ["PSYC","100","A01","Winter2025","Dr. Garcia","MWF","14:00","15:00","H101","Abbotsford"],
    ["PSYC","100","A02","Winter2025","Dr. Martinez","TuTh","10:00","11:30","H103","Abbotsford"],
    ["HIST","101","A01","Winter2025","Dr. Lopez","MWF","11:00","12:00","I101","Abbotsford"],
    ["PHIL","100","A01","Winter2025","Dr. Anderson","TuTh","13:00","14:30","J101","Abbotsford"],
    ["ECON","101","A01","Winter2025","Dr. Thomas","MWF","13:00","14:00","K101","Abbotsford"],
    ["ART","100","A01","Winter2025","Dr. Moore","TuTh","15:00","16:30","L101","Abbotsford"]
  ];
  sections.forEach(s => insertSection.run(...s));

  const insertCompleted = db.prepare(`INSERT INTO completed_courses (student_email, subject, course_number, grade, semester) VALUES (?, ?, ?, ?, ?)`);
  
  const completedCourses = [
    // Alex - 5 courses (semester 2 makes sense)
    ["alex.chen@ufv.ca","COMP","150","A","Fall2024"],
    ["alex.chen@ufv.ca","COMP","125","B+","Fall2024"],
    ["alex.chen@ufv.ca","MATH","111","A-","Fall2024"],
    ["alex.chen@ufv.ca","ENGL","105","B+","Fall2024"],
    ["alex.chen@ufv.ca","ART","100","A","Winter2024"],
    
    // Jordan - more courses
    ["jordan.lee@ufv.ca","COMP","150","A","Fall2023"],
    ["jordan.lee@ufv.ca","COMP","160","A-","Fall2023"],
    ["jordan.lee@ufv.ca","COMP","161","A","Winter2024"],
    ["jordan.lee@ufv.ca","COMP","251","B+","Fall2024"],
    ["jordan.lee@ufv.ca","MATH","111","B","Fall2023"],
    ["jordan.lee@ufv.ca","MATH","112","B+","Winter2024"],
    ["jordan.lee@ufv.ca","ENGL","105","A","Fall2023"]
  ];
  completedCourses.forEach(c => insertCompleted.run(...c));

  //Program structures - Including requirements and total credits needed
  const insertProgram = db.prepare(`INSERT INTO program_requirements (program, required_courses, total_credits, elective_credits) VALUES (?, ?, ?, ?)`);
  

  
  const programs = [
    ["Computing Science Major","COMP 125, COMP 150, COMP 155, COMP 230, COMP 251, COMP 256, MATH 111, MATH 112, MATH 125, MATH 221, MATH 225, STAT 270, COMP 340, COMP 359, COMP 370, COMP 380, COMP 382, COMP 420",120,59],
    // Bachelor of CIS
    ["Computer Information Systems Degree", "CIS 145, CIS 190, COMP 125, CIS 192, COMP 150, MATH 125, CIS 291, COMP 155, CIS 221, CMNS 251, CIS 285, CIS 270, COMP 230, COMP 251, CIS 385, COMP 340, STAT 106, COMP 390, CIS 485", 122, 57]
  ];
  programs.forEach(p => insertProgram.run(...p));

  const insertAvailability = db.prepare(`INSERT INTO course_availability (subject, course_number, fall, winter, summer) VALUES (?, ?, ?, ?, ?)`);
  
  const availability = [
    ["COMP","120",1,1,0],
    ["COMP","125",1,1,0],
    ["COMP","150",1,1,0],
    ["COMP","152",1,1,0],
    ["COMP","155",1,1,0],
    ["COMP","230",1,1,0],
    ["COMP","251",1,1,0],
    ["COMP","256",1,1,0],
    ["COMP","298",1,1,0],
    ["COMP","299",0,1,0],
    ["COMP","325",1,0,0],
    ["COMP","331",0,1,0],
    ["COMP","340",1,1,0],
    ["COMP","350",1,0,0],
    ["COMP","351",0,1,0],
    ["COMP","359",1,1,0],
    ["COMP","360",0,1,0],
    ["COMP","361",1,0,0],
    ["COMP","370",1,1,0],
    ["COMP","371",0,1,0],
    ["COMP","380",1,0,0],
    ["COMP","381",0,1,0],
    ["COMP","382",1,0,0],
    ["COMP","386",0,1,0],
    ["COMP","390",1,1,0],
    ["COMP","398",0,1,0],
    ["COMP","399",1,0,0],
    ["COMP","420",1,1,0],
    ["COMP","430",1,0,0],
    ["COMP","431",0,1,0],
    ["COMP","440",1,1,0],
    ["COMP","445",0,1,0],
    ["COMP","455",1,0,0],
    ["COMP","481",0,1,0],
    ["COMP","482",1,0,0],
    ["COMP","486",0,1,0],
    ["COMP","490",1,0,0],
    ["CIS","100",1,1,0],
    ["CIS","110",1,1,0],
    ["CIS","145",1,1,0],
    ["CIS","190",1,1,0],
    ["CIS","192",1,1,0],
    ["CIS","221",1,1,0],
    ["CIS","224",1,1,0],
    ["CIS","245",1,1,0],
    ["CIS","270",1,1,0],
    ["CIS","285",1,1,0],
    ["CIS","291",1,1,0],
    ["CIS","292",1,1,0],
    ["CIS","321",1,0,0],
    ["CIS","341",0,1,0],
    ["CIS","385",1,1,0],
    ["CIS","386",0,1,0],
    ["CIS","392",1,0,0],
    ["CIS","394",0,1,0],
    ["CIS","395",1,0,0],
    ["CIS","440",1,1,0],
    ["CIS","480",1,0,0],
    ["CIS","485",0,1,0],
    ["CIS","495",1,0,0],
    ["CIS","496",0,1,0],
    ["CIS","497",1,0,0],
    ["MATH","111",1,1,0],
    ["MATH","112",1,1,0],
    ["MATH","125",1,1,0],
    ["MATH","221",1,1,0],
    ["MATH","225",1,0,0],
    ["STAT","106",1,1,0],
    ["STAT","270",1,1,0],
    ["CMNS","251",1,1,0],
    ["ENGL","110",1,1,1],
    ["PHYS","111",1,1,0],
    ["PHYS","112",1,1,0],
    ["PSYC","100",1,1,1],
    ["HIST","101",1,1,0],
    ["PHIL","100",1,1,0],
    ["ECON","101",1,1,0],
    ["ART","100",1,1,0]
  ];
  availability.forEach(a => insertAvailability.run(...a));

  console.log("✅ Realistic data seeded!");
}

if (require.main === module) {
  seedDatabase();
}