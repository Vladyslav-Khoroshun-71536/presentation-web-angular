# Speaker script – Red Panda & Fox

Two narrators take turns. The same text is in the speaker notes of presentation.pptx (labels RED PANDA / FOX).

## Slide 1 – From the Browser to Angular

**RED PANDA:** Hello and welcome! I am the Red Panda, and together with my friend the Fox I will guide you through this presentation.

**FOX:** Hi everyone, I am the Fox. We will take turns explaining the material, so you will hear both of our voices all the way through.

**RED PANDA:** This is our technical presentation for the Team Project IT course. On the screen you can see the student IDs of both authors: 71536 and 73705. We prepared this presentation together as a team.

**FOX:** Our presentation combines two topics from the topic list. The first one is B01, How Web Applications Work: HTML, CSS and JavaScript. The second one is B06, Angular Fundamentals. We decided to combine them because they naturally build on each other. You cannot really understand Angular without understanding what the browser does with HTML, CSS and JavaScript, and once you understand plain JavaScript, it becomes much clearer why a framework such as Angular exists and which problems it solves.

**RED PANDA:** To keep everything practical, we use one real application throughout the whole presentation: our Task Manager. It is a small but complete system. It has a Java Spring Boot REST API, a PostgreSQL database with two related tables, tasks and categories, a plain HTML, CSS and JavaScript frontend, and a second frontend written in Angular that talks to exactly the same API. The backend and the plain JavaScript frontend are deployed on a public server, so the examples you will see are not mockups but running software.

**FOX:** This is the advanced track, so the presentation is around two hours long. It includes theory, diagrams, code walkthroughs, live demonstrations, testing and deployment. All the source code, the instructions to run it and the screenshots are in our GitHub repository, and the link is in the README file.

**RED PANDA:** Let us start with the plan for the next two hours.

## Slide 2 – Agenda

**FOX:** Here is the agenda. The presentation has four parts.

**RED PANDA:** Part one covers the fundamentals from topic B01. We start with the big picture: what happens between typing an address in the browser and seeing a page. Then we look at the HTTP protocol, because every interaction in a web application is an HTTP request and an HTTP response. After that we go through the three languages of the browser: HTML for structure, CSS for presentation and JavaScript for behaviour. We finish part one with the DOM, events, forms and the fetch API, and with a walkthrough of our plain JavaScript Task Manager.

**FOX:** Part two is shorter and explains the application behind the frontend. We describe the REST API contract, the layers of the Spring Boot backend, the PostgreSQL schema with a one-to-many relationship, and how the system is deployed. This part connects the frontend topics with the rest of the course.

**RED PANDA:** Part three covers topic B06, Angular. We explain what Angular is and why a framework helps, then go through components and templates, the new control flow syntax, signals, services and dependency injection, routing, reactive forms and the HttpClient. For every concept we show the real code of our Angular client.

**FOX:** Part four is about quality. We show the automated tests, how the application is built and deployed, and we compare the plain JavaScript version with the Angular version honestly, including the limitations. We end with common problems, how to diagnose them, a summary and references.

**RED PANDA:** Throughout the presentation there are demo slides. At these points we switch to the running application and show the described behaviour live.

## Slide 3 – Learning objectives

**FOX:** Before we start, let us say clearly what you should be able to do after watching this presentation. We formulated four learning objectives.

**RED PANDA:** First, you should be able to explain the complete request flow. When the user clicks "Add task", you should be able to follow that click step by step: the event handler in JavaScript, the HTTP request with its method, URL, headers and JSON body, the REST controller in Spring Boot, the service and repository, the SQL statement in PostgreSQL, and the way back to the browser, where the page is updated. This end-to-end picture is the most important thing in the whole presentation.

**FOX:** Second, you should be able to read and write basic front-end code: an HTML document with semantic elements and a form, CSS rules with selectors, the box model, flexbox and grid, and JavaScript that reads and changes the DOM and reacts to events.

**RED PANDA:** Third, you should be able to build a simple Angular client: create components with templates, put the data access into a service, inject it with dependency injection, define routes, build a reactive form with validation and call a REST API with HttpClient.

**FOX:** Fourth, you should be able to verify and troubleshoot such an application. That means writing simple automated tests, using the browser developer tools to inspect network requests, and recognising typical problems such as CORS errors, validation errors with status 400, missing resources with 404, and server errors with 500.

**RED PANDA:** Each part of the presentation is mapped to one of these objectives, and at the end we come back to them in the summary.

## Slide 4 – One application, two frontends

**FOX:** This diagram shows the architecture of the system we use in the whole presentation. It is worth remembering, because we will come back to it many times.

**RED PANDA:** On the left there is the browser. The browser can load two different frontends. The first one is written in plain HTML, CSS and JavaScript, without any framework. This is our example for topic B01. The second one is written in Angular, and this is our example for topic B06. Both frontends are just static files: HTML, CSS and JavaScript. The browser downloads them and runs them.

**FOX:** Both frontends talk to the same backend: a REST API written in Java with Spring Boot. Its base path is slash api slash v1. The frontends never connect to the database directly. They only send HTTP requests with JSON data, for example GET slash api slash v1 slash tasks, and receive JSON responses.

**RED PANDA:** The backend stores data in a PostgreSQL database. There are two tables: categories and tasks. Each task can belong to one category, so there is a one-to-many relationship, implemented with a foreign key column category_id in the tasks table.

**FOX:** Why did we design it like this? Having two clients for one API is a pattern that also appears in the course materials. It makes a fair comparison possible: the server, the data and the API contract stay exactly the same, and only the frontend technology changes. So when we later compare plain JavaScript with Angular, the differences you see really come from the frontend approach and not from a different backend.

**RED PANDA:** The backend and the plain JavaScript frontend are deployed together on a public server at jajakoob dot coffeedev dot dev. The Angular client can be started locally and is configured to talk to the same deployed API.

## Slide 5 – Demo 1 · The application we will build on

**FOX:** Let us start with a short demonstration of the finished application, so that you know what we are talking about in the theory parts.

**RED PANDA:** We open the address jajakoob dot coffeedev dot dev in the browser. This is the plain JavaScript version of the Task Manager, served by the Spring Boot application. On the left you can see the list of categories, for example University, Work and Personal, with the number of tasks in each category. In the main area there is the list of tasks.

**FOX:** Now we create a new task. We click the button to add a task, a dialog opens, we type a title, for example "Record the presentation", an optional description, and we choose the category University. After saving, the task appears in the list immediately. The page was not reloaded. Only one HTTP request was sent in the background, and then the list was rendered again.

**RED PANDA:** Next we mark the task as completed by clicking the check button. The title is crossed out and the counters at the top change. We can also filter: we choose a category in the filter, or switch between all, open and completed tasks.

**FOX:** Then we open the statistics page. It shows the total number of tasks, the number of completed and incomplete tasks, the completion percentage and the number of tasks per category. The Refresh Statistics button downloads the latest data again. We also open info.json, which is a small public JSON file with information about the application.

**RED PANDA:** Finally, we refresh the browser with F5. All the tasks are still there. This proves that the data is not stored in the browser memory but in the PostgreSQL database on the server.

**FOX:** Keep this demo in mind. In the next part we will open the hood and see exactly how every one of these actions works.

## Slide 6 – Part 1

**FOX:** We are now starting part one, which corresponds to topic B01: How Web Applications Work.

**RED PANDA:** In this part we build the foundation for everything else. We go from the network level up to the code that runs in the browser. We will look at the browser and the server, URLs and DNS, the HTTP protocol, and then at the three technologies the browser understands: HTML, CSS and JavaScript. After that we cover the DOM, events, forms and the fetch API, and we finish with a walkthrough of the plain JavaScript Task Manager that you have just seen in the demo.

**FOX:** Even if you have already written some web pages, we recommend that you do not skip this part. Many problems that developers have with frameworks such as Angular, for example with CORS, with forms or with asynchronous code, are in fact problems with these fundamentals.

## Slide 7 – What happens when you open a URL

**FOX:** Let us begin with a classic question: what happens when you type an address such as https colon slash slash jajakoob dot coffeedev dot dev into the browser and press Enter?

**RED PANDA:** Step one: the browser parses the URL. It finds the scheme, https, the host name, and the path, which in this case is just a slash.

**FOX:** Step two: DNS lookup. Computers communicate using IP addresses, not names. The browser asks the Domain Name System to translate the host name into an IP address. The answer is often cached, so this step can be very fast.

**RED PANDA:** Step three: the browser opens a TCP connection to the server, usually on port 443 for HTTPS. On top of TCP it performs a TLS handshake. TLS encrypts the communication and lets the browser verify, with a certificate, that it is really talking to the right server.

**FOX:** Step four: the browser sends an HTTP request, for example GET slash, with headers that describe what the browser accepts.

**RED PANDA:** Step five: the server, in our case the Spring Boot application, prepares an HTTP response: a status code, headers and a body. For the main page the body is an HTML document.

**FOX:** Step six: the browser parses the HTML and builds the DOM tree. When it finds references to other resources, such as a CSS file, a JavaScript file or images, it sends further HTTP requests for them. It then calculates the layout, paints the page and runs the JavaScript.

**RED PANDA:** The important message here is that a single page view usually consists of many HTTP requests. You can see all of them in the Network tab of the developer tools, which we will use a lot in the demos.

## Slide 8 – Client and server: who does what

**FOX:** A web application is always split between two sides: the client and the server. Understanding who is responsible for what is essential, especially for security.

**RED PANDA:** The client is the browser. It renders HTML and CSS, runs JavaScript, reacts to user events such as clicks and key presses, and sends HTTP requests to the server, for example with the fetch function. The client is also responsible for user experience: showing a loading indicator while data is coming, showing a friendly error message when something goes wrong, and validating forms early so that the user gets quick feedback.

**FOX:** The server is our Spring Boot application. It exposes the REST API, applies business rules and talks to the database. And very importantly, it validates the input again. Why again? Because everything that runs in the browser is under the control of the user. Anybody can open the developer tools, change the JavaScript or send an HTTP request manually with curl or Postman, completely bypassing our form. So client-side validation is for convenience, and server-side validation is for correctness and security.

**RED PANDA:** The second key point is secrets. The code of the frontend is downloaded by every visitor and can be read by everyone. Therefore no secret may ever be placed in the frontend: no database password, no private API key. In our Task Manager the database credentials are environment variables of the Java server. The browser only knows the address of the API, which is public anyway.

**FOX:** This division of responsibilities is also the reason why the course rules say that browser code may only use public, publishable keys, while private keys belong to the server.

## Slide 9 – Anatomy of an HTTP request and response

**FOX:** Now let us look at HTTP in detail. On this slide you can see a real request and response from our Task Manager, written in the raw text form of HTTP/1.1.

**RED PANDA:** The request starts with the request line: the method POST, the path slash api slash v1 slash tasks, and the protocol version. POST means that we want to create something new.

**FOX:** Then come the headers. Host tells the server which website we want, because one server can host many domains. Content-Type application slash json says that the body of the request is JSON. Accept says which format we would like in the response.

**RED PANDA:** After an empty line comes the body. Here it is a JSON object with the title of the new task, an empty description represented as null, and category_id equal to one. Notice the naming: the API uses snake case, category underscore id, because that is how our backend defined the contract.

**FOX:** The response has the same structure. The status line says HTTP 1.1 201 Created. The number is what matters for the program, the text is for humans. 201 means that a new resource was created. Then there are headers, again Content-Type application JSON, and the body with the created task. The server added fields the client did not send: the generated id, twelve, the completed flag set to false, the category name taken from the categories table, and the creation time.

**RED PANDA:** This pattern, sending JSON and getting JSON back with a meaningful status code, is what every REST call in our application looks like. When you debug, you can see exactly this information in the Network tab of the developer tools: open the request and look at the Headers, Payload and Response sections.

## Slide 10 – HTTP methods and status codes in our API

**FOX:** This table summarises the HTTP methods and status codes used by our Task Manager API. It is also a good reference for the REST concepts in general.

**RED PANDA:** GET is used for reading data. GET slash api slash v1 slash tasks returns the list of tasks. It accepts optional query parameters: category_id and completed. GET requests must not change any data, so they are safe and can be repeated or cached.

**FOX:** POST creates a new resource. A successful POST returns 201 Created together with the created object. If the title is empty, or if the category does not exist, the server returns 400 Bad Request, which means: the client sent something wrong.

**RED PANDA:** PATCH changes only the fields that are sent in the body. For example, the body completed true only marks the task as completed and leaves the title untouched. This is different from PUT, which by convention replaces the whole resource. In our API the id is passed as a query parameter, id equals five. If there is no task with this id, the result is 404 Not Found.

**FOX:** DELETE removes the task. A successful deletion returns 204 No Content, which means: everything went fine, and there is no body in the response.

**RED PANDA:** For categories there is one more interesting code: 409 Conflict, returned when we try to create a category with a name that already exists.

**FOX:** Let us remember the families of status codes. 2xx means success. 4xx means a client error: the request was wrong, so repeating it unchanged will not help. 5xx means a server error: the request may have been correct, but the server failed, for example because the database was not available. This distinction is very useful when you debug: it tells you on which side to look for the problem.

## Slide 11 – JSON and REST in one slide

**FOX:** Two more terms appear everywhere in web development: JSON and REST.

**RED PANDA:** JSON, JavaScript Object Notation, is a text format for exchanging data. It has objects in curly braces with key-value pairs, arrays in square brackets, strings in double quotes, numbers, the values true and false, and null. Even though it comes from JavaScript, every language can read and write it. In Java, Spring Boot converts objects to JSON and back automatically with the Jackson library.

**FOX:** In JavaScript there are two key functions. JSON dot stringify converts an object into a JSON string, which we need when we send data in a request body. JSON dot parse does the opposite. When we use fetch, we usually call response dot json, which reads the body and parses it in one step.

**RED PANDA:** REST is an architectural style for APIs. Its main ideas are simple. Data is organised into resources, and each resource has a URL, such as slash tasks or slash categories. The HTTP method expresses what we want to do with the resource: GET to read, POST to create, PUT or PATCH to update, DELETE to remove. The status code expresses the result. And the communication is stateless: every request contains all the information the server needs. The server does not remember the previous request of this client.

**FOX:** Statelessness has a very practical consequence. Any request can be sent again independently, and it can be tested on its own with curl or Postman. That is exactly why REST APIs are so easy to test, and why one API can serve many different clients, like our two frontends.

## Slide 12 – HTML: the structure of the page

**FOX:** Now we move to the languages of the browser, starting with HTML, the HyperText Markup Language. HTML describes the structure and the meaning of the content.

**RED PANDA:** Every HTML document starts with the doctype declaration, which tells the browser to use the modern standards mode. The html element has a lang attribute, which helps screen readers and search engines.

**FOX:** Inside the head we put information about the document that is not displayed directly. The meta charset UTF-8 makes sure that characters such as Polish or Ukrainian letters are displayed correctly. The viewport meta tag is essential for mobile devices: without it, a phone would display the page as if it were a desktop page, zoomed out. The title appears in the browser tab. The link element loads our CSS file.

**RED PANDA:** The body contains the visible content. Notice that we use semantic elements: header for the top of the page, main for the main content, section for a logical part. They behave like ordinary div elements, but they carry meaning. Screen readers use them to let users jump between areas, and the code is easier to read for developers.

**FOX:** The list of tasks is an unordered list with the id task-list. It is empty in the HTML, because the tasks are loaded later from the API by JavaScript and inserted into this list.

**RED PANDA:** At the end we load app dot js with the defer attribute. Defer means: download the script in parallel, but run it only after the whole HTML has been parsed. This guarantees that when our JavaScript looks for the element with id task-list, the element already exists. Without defer, a script in the head would run too early and would not find the elements.

## Slide 13 – HTML forms and accessibility

**FOX:** Forms are the main way users enter data, so let us look at the task form.

**RED PANDA:** A form groups input fields and a submit button. Each field has a label, and the for attribute of the label matches the id of the input. This connection is important for accessibility: a screen reader reads the label when the field gets focus, and clicking on the label moves the focus into the field, which also makes the clickable area bigger on mobile phones.

**FOX:** The title input has two validation attributes. Required means the field cannot be empty, and maxlength limits the number of characters. The browser checks these rules by itself before submitting the form and shows a message to the user. This is called constraint validation, and it is available without a single line of JavaScript.

**RED PANDA:** The description uses a textarea, because it can contain several lines. The category is a select element. In the HTML it only contains the first option, No category, with an empty value. The other options are created dynamically by JavaScript from the list of categories returned by the API, so new categories appear automatically.

**FOX:** Finally there is the button with type submit. Pressing this button, or pressing Enter in a text field, triggers the submit event of the form. Using the submit event instead of only a click handler on the button is better, because it supports the keyboard naturally.

**RED PANDA:** By default, submitting a form makes the browser navigate to a new page and send the data in the classic way. In a modern single page style application we do not want that. As we will see in a moment, our JavaScript calls event dot preventDefault and sends the data with fetch instead.

## Slide 14 – CSS: selectors, cascade and the box model

**FOX:** The second language is CSS, Cascading Style Sheets. CSS describes how the elements look: colours, fonts, spacing and layout.

**RED PANDA:** A CSS rule has a selector and a block of declarations. The selector chooses elements. An element selector, such as button, applies to all buttons. A class selector, with a dot, such as dot task-row, applies to all elements with that class. An id selector, with a hash, applies to one unique element. Pseudo-classes describe a state: colon hover when the mouse is over the element, colon focus when the input has keyboard focus.

**FOX:** When several rules set the same property, the cascade decides which one wins. First, more specific selectors win: an id is more specific than a class, and a class is more specific than an element. If the specificity is equal, the rule that appears later in the file wins. In practice, we mostly use classes, because they are reusable and have a moderate specificity.

**RED PANDA:** On the right is the box model. Every element is a rectangular box. Inside is the content, around it the padding, then the border, and outside the margin, which separates the element from its neighbours. A very common surprise for beginners is that by default the width property only applies to the content, so padding and border make the element wider than expected. The rule box-sizing border-box fixes this: the width then includes padding and border. Our stylesheet applies it to all elements.

**FOX:** The display property decides how a box participates in the layout. Block elements take the full width, inline elements flow with the text, and flex and grid turn the element into a layout container. For sizes, relative units such as rem and percent make the design more flexible than fixed pixels.

## Slide 15 – Layout with Flexbox, Grid and media queries

**FOX:** Layout used to be the most difficult part of CSS, but today we have two excellent tools: Flexbox and Grid.

**RED PANDA:** Flexbox arranges items in one dimension, either in a row or in a column. In our task row, display flex puts the text and the buttons next to each other. Justify-content space-between pushes the content to the left and the action buttons to the right. Align-items center aligns them vertically, and gap adds space between the items without margins on every element.

**FOX:** Grid works in two dimensions, rows and columns at the same time. The statistics page uses a grid for the summary cards. The value repeat auto-fit minmax 150 pixels 1fr is a very useful pattern. It means: create as many columns as fit into the available width, each at least 150 pixels wide, and distribute the remaining space equally. On a wide screen we get four cards in one row, on a narrow screen two, and on a phone one. The layout becomes responsive without a single media query.

**RED PANDA:** When we need different rules for different screen sizes, we use media queries. The rule at the bottom says: if the screen is at most 700 pixels wide, change the direction of the task row to a column, so the buttons go below the text instead of being squeezed next to it.

**FOX:** A practical tip: in the browser developer tools, the Elements panel shows small flex and grid badges next to these elements. Clicking them draws an overlay over the page, showing the lines and gaps. This is the fastest way to understand why a layout looks the way it does.

## Slide 16 – Accessibility and responsive design

**FOX:** Before we continue with JavaScript, let us spend a moment on two qualities that are easy to forget: accessibility and responsive design. They are not extras; they decide whether people can use the application at all.

**RED PANDA:** Accessibility means that the application can be used by everyone, including people who use a screen reader, people who navigate only with the keyboard, and people with low vision. The most effective technique is surprisingly simple: use the right HTML element for the job. Use a button element for actions such as delete or save, and an anchor element for navigation to another page. Do not build buttons from div elements with click handlers, because a div cannot receive keyboard focus and a screen reader does not announce it as a button. Give every input a label, as we did in our form.

**FOX:** Keyboard users move through the page with the Tab key. Every interactive element must be reachable, and the focused element must be clearly visible. Never remove the focus outline without providing a different visible focus style.

**RED PANDA:** Text must be readable: sufficient font size and enough contrast between the text and the background. And information must never be conveyed by colour alone. In our task list, a completed task is not only grey, it is also crossed out and has the text Completed.

**FOX:** Responsive design means that the layout adapts to the screen. Many users open web applications on their phones. The viewport meta tag, fluid layouts with flexbox and grid, relative units and media queries make this possible. Touch targets, such as buttons, should be large enough to tap comfortably.

**RED PANDA:** A good habit is to test the page with the keyboard only, and with the device toolbar in the developer tools, which simulates different phone sizes.

## Slide 17 – JavaScript essentials for the frontend

**FOX:** The third language of the browser is JavaScript. It is the only programming language that browsers run natively, and it is responsible for the behaviour of the page. Before we touch the DOM, let us review the language features that our Task Manager uses all the time.

**RED PANDA:** We declare variables with const by default. Const means the variable cannot be reassigned. Note that the object inside can still change: state is constant, but state dot tasks can be replaced with a new array. When a variable must be reassigned, like API_BASE, which is read from a configuration file at startup, we use let. The old keyword var should be avoided because of its confusing scoping rules.

**FOX:** Our application keeps all its data in one object called state: the tasks, the categories and the currently selected filters. This is a very simple form of state management, and later we will see how Angular handles the same idea with signals.

**RED PANDA:** Arrow functions are a short syntax for functions. They are used heavily with array methods. Filter returns a new array with the elements that match a condition, so visibleTasks returns only the tasks that match the selected status. Map transforms every element, for example a list of tasks into a list of titles. Combining filter with length is a quick way to count completed tasks.

**FOX:** The spread syntax, three dots, copies the properties of an object into a new object. Here we create a copy of a task with the completed flag inverted. Finally, the nullish coalescing operator, two question marks, gives a default value when something is null or undefined, for example the text No category when a task has no category. Together with optional chaining, question mark dot, these operators make the code safe when the API returns missing values.

## Slide 18 – Where does the data live?

**FOX:** An important design question in every web application is: where does the data live? This question explains many behaviours that confuse beginners.

**RED PANDA:** Data can live in the browser in several places. JavaScript variables, such as our state object, live in memory. They are fast, but they disappear completely when the page is reloaded. The browser also offers localStorage, a small key-value storage that survives reloads. However, it belongs to one browser on one device. If you open the application on your phone, your laptop's localStorage is not there. The URL itself can also hold state, for example a selected filter as a query parameter, which has the advantage that the view can be bookmarked and shared.

**FOX:** For our Task Manager, the tasks must be the same for everybody and on every device, and they must survive restarts. Therefore the source of truth is the PostgreSQL database on the server. Both frontends only keep a copy of the data in memory, in the state object in vanilla JavaScript or in signals in Angular.

**RED PANDA:** This has a practical consequence for the code. After every change, such as creating or deleting a task, we have two options. We can update the local copy ourselves, which is fast but can get out of sync with the server. Or we can reload the data from the server, which is simpler and always correct, at the cost of one more request. Both of our frontends use the second approach: after a successful POST, PATCH or DELETE they call load or reload. For a small application this is the right trade-off.

**FOX:** This is also why, in the first demo, the data was still there after pressing F5: the browser's memory was cleared, but the data was loaded again from the server.

## Slide 19 – The DOM: the page as a tree of objects

**FOX:** When the browser parses HTML, it does not keep the text. It builds a tree of objects called the DOM, the Document Object Model. Every element becomes a node in this tree: the document at the top, then the html element, the body, our main element, the list with id task-list, and inside it one list item for each task.

**RED PANDA:** JavaScript can read and change this tree, and the browser immediately shows the changes on the screen. This is the basic mechanism of every dynamic web page, including pages built with frameworks. Angular also changes the DOM in the end; it just does it for us.

**FOX:** To work with the DOM we first need to find elements. The method document dot querySelector takes a CSS selector and returns the first matching element. In our Task Manager there is a tiny helper function called dollar sign, which is just a shorter name for querySelector. document dot querySelectorAll returns all matching elements.

**RED PANDA:** Once we have an element, we can change it. The textContent property sets the text. The classList property adds, removes or toggles CSS classes, which is the preferred way to change the appearance, because the actual styles stay in the CSS file. We can also create new elements with document dot createElement and add them to the tree with append.

**FOX:** There is one important performance remark. Changing the DOM is relatively expensive, because the browser may need to recalculate the layout. That is why our application builds the complete list of tasks as one piece of HTML and inserts it at once, instead of inserting the items one by one. Frameworks such as Angular are optimised for this: they compare the new data with the old one and update only the nodes that really changed.

## Slide 20 – Rendering a list from data

**FOX:** This slide shows, in a slightly simplified form, the function renderTasks from our plain JavaScript frontend. It turns data into what the user sees.

**RED PANDA:** First, it gets the list of tasks that match the current filters, and updates a counter with textContent.

**FOX:** Then it builds the HTML for the whole list. It uses map to convert each task object into a string of HTML. The backticks create template literals, which allow multi-line strings and embedded expressions with dollar sign and curly braces. For example, if the task is completed, the class is-complete is added, so CSS can cross out the title. Finally join with an empty string connects all pieces, and the result is assigned to innerHTML of the list, which replaces its content in one operation.

**RED PANDA:** Look at the buttons. Each button has a data attribute, such as data-toggle, data-edit or data-delete, containing the id of the task. Data attributes are a standard way to store small pieces of information in the HTML. When the user clicks a button, the event handler can read this id and knows which task to change.

**FOX:** And now the most important detail on this slide: escapeHtml around the title. The title comes from the user. If someone created a task with the title "less-than script greater-than" with some malicious code, and we inserted it into innerHTML without escaping, the browser would interpret it as HTML and could execute it. This attack is called cross-site scripting, XSS. The escapeHtml function replaces the special characters, such as less-than, greater-than, ampersand and quotes, with HTML entities, so the text is always shown as text. Rule to remember: never put untrusted data into innerHTML without escaping. With textContent, or with Angular templates, the escaping happens automatically.

## Slide 21 – Events and event delegation

**FOX:** JavaScript in the browser is event driven. The code does not run from top to bottom and finish. Instead, we register functions that the browser calls when something happens: a click, a key press, a change of a select, the submission of a form, or the arrival of data from the network.

**RED PANDA:** We register these functions with addEventListener. The first argument is the type of the event, here click, and the second is the handler function, which receives an event object.

**FOX:** There is an interesting problem here. The task rows are created dynamically and are replaced every time the list is rendered. If we attached a listener to every single button, we would have to do it again after every render, and we could easily create memory leaks. The solution is called event delegation. Events in the DOM bubble up: a click on a button is also a click on its parent, on the list, and so on up to the document. So we attach only one listener, to the list element, which never changes.

**RED PANDA:** Inside the handler, event dot target is the element that was actually clicked. The method closest walks up from that element and finds the nearest ancestor that matches a selector, for example an element with the attribute data-toggle. If it finds one, we know the user clicked the toggle button. The dataset property gives us access to the data attributes, so toggle dot dataset dot toggle is the id of the task.

**FOX:** Then the handler sends a PATCH request with the inverted completed flag, waits for it with await, and reloads the data. For deletion, it first asks for confirmation with the built-in confirm dialog. The handler is marked async, so we can use await inside it. That brings us to asynchronous code and the fetch API.

## Slide 22 – fetch, Promises and async/await

**RED PANDA:** Network requests take time, from a few milliseconds to several seconds. JavaScript in the browser runs on a single main thread, and if it waited for the network in a blocking way, the whole page would freeze. That is why network operations are asynchronous.

**FOX:** The fetch function starts an HTTP request and immediately returns a Promise. A Promise is an object that represents a value that will be available in the future, or an error. With the keywords async and await we can write asynchronous code that reads like normal sequential code. Await pauses only the current async function until the Promise is settled; the rest of the page stays responsive.

**RED PANDA:** This slide shows the helper function api from our frontend. It builds the full URL from API_BASE and the path, copies the options such as method and body, and adds the header Content-Type application JSON. When the response arrives, it reads the body as JSON, except for status 204, which has no body.

**FOX:** Now a very important detail that many developers get wrong: fetch does not throw an error for HTTP error statuses. A 404 or a 500 is still a successful HTTP exchange from the point of view of fetch. It only rejects the Promise when the network itself fails, for example when the server is unreachable. Therefore we must check response dot ok, which is true only for statuses from 200 to 299, and throw our own error otherwise. The error message is taken from the JSON body returned by the server, which in our backend has a field called message.

**RED PANDA:** The last line shows Promise dot all. It starts two requests at the same time, for the categories and for the tasks, and waits until both are finished. This is faster than waiting for one after the other. If any of them fails, the whole Promise dot all fails, and we show an error state.

## Slide 23 – Submitting a form with JavaScript

**RED PANDA:** Let us put the pieces together and look at how the task form is submitted.

**FOX:** We listen to the submit event of the form. The first line of the handler is event dot preventDefault. Without it, the browser would perform the classic form submission and navigate away, and our page would reload. With it, we take full control.

**RED PANDA:** The same form is used for creating and for editing tasks. There is a hidden field with the id of the task. If it is empty, we are creating a new task, so we send a POST request to slash tasks. If it contains an id, we are editing, so we send a PATCH request to slash tasks question mark id equals that id.

**FOX:** We build the request body from the values of the fields. Note the expression for category_id: the value of the select is an empty string for the option No category, and we convert it to null with the or operator, because the API expects either a number or null, not an empty string. These small conversions between the form values, which are always strings, and the types expected by the API, are a typical source of bugs.

**RED PANDA:** The request is wrapped in try and catch. If everything succeeds, we close the dialog, reload the data from the server so that the list shows the real state of the database, and display a short toast notification. If the api function throws, for example because the server returned 400, we show the error message from the server to the user instead of failing silently.

**FOX:** This is the complete cycle of a web application in about fifteen lines: an event, reading the form, an HTTP request with JSON, handling success and failure, and updating the DOM.

## Slide 24 – End-to-end: one click, step by step

**RED PANDA:** This slide is the heart of part one. It shows the full path of a single click through the system. We recommend pausing here and following each step.

**FOX:** Step one: the user clicks the check button next to a task. Step two: the click bubbles up to the task list, where our delegated event listener reads the data-toggle attribute and finds the task with id five in the state.

**RED PANDA:** Step three: the frontend calls fetch with the method PATCH, the URL slash api slash v1 slash tasks question mark id equals five, the header Content-Type application JSON and the body completed true. The request travels over HTTPS to the server.

**FOX:** Step four: in Spring Boot, the request is matched to the update method of the TaskController. The controller loads the task through the repository, checks that completed is really a boolean, and changes the field.

**RED PANDA:** Step five: Hibernate, the persistence layer used by Spring Data JPA, translates this change into an SQL statement, UPDATE tasks SET completed equals true WHERE id equals five, and PostgreSQL stores it.

**FOX:** Step six: the controller returns the updated task, Spring converts it to JSON, and the server sends 200 OK with the JSON body.

**RED PANDA:** Step seven: in the browser, the await in our handler continues. We call load, which fetches the fresh list of tasks and categories, and renderTasks, which rebuilds the list. The title is now crossed out and the counters are updated.

**FOX:** All of this typically takes less than a few hundred milliseconds. When something does not work, this diagram tells you where to look: the Console tab for JavaScript errors in steps one and two and seven, the Network tab for the request and response in steps three and six, and the server logs for steps four and five.

## Slide 25 – Demo 2 · DevTools: watching the request flow

**RED PANDA:** Now we switch to the browser for the second demonstration. We open the developer tools with F12 and go to the Network tab. To hide images, fonts and styles, we choose the filter Fetch slash XHR, so only the API calls remain.

**FOX:** First, we reload the page. We can see two requests started almost at the same time: GET categories and GET tasks. This is the Promise dot all from the code. We click on the tasks request and look at the Response tab: it is the JSON array of tasks, with category names included.

**RED PANDA:** Next, we toggle a task. A new request appears: PATCH tasks question mark id equals some number. In the Payload tab we see the JSON body, completed true, and in the Headers tab the status 200 and the content type. Immediately after it we see another GET of tasks and categories, which is the reload of the data.

**FOX:** Now we provoke an error on purpose. We open the Console tab and call our api function manually with a POST request and an empty title. The server answers with status 400 Bad Request, and in the response body we can read the message Task title is required. This shows that even if somebody bypasses the form, the server protects the data.

**RED PANDA:** Finally, we look at the Elements tab and toggle a task again. We can watch the article element of that task get the class is-complete. This is the DOM being updated by our renderTasks function.

**FOX:** The developer tools are the most important debugging instrument of a web developer. If you remember only one practical thing from this part, it should be: when something does not work, open the Network tab and look at the request and the response.

## Slide 26 – Part 1 takeaways

**RED PANDA:** Let us summarise part one with four takeaways.

**FOX:** First: everything is HTTP. Loading the page, loading the tasks, saving a task: each of these is an HTTP request with a method, a URL, headers and an optional body, and an HTTP response with a status code. If you can read a request and a response in the Network tab, you can debug almost any web application.

**RED PANDA:** Second: the browser has three languages with three responsibilities. HTML describes the structure and meaning, CSS the presentation and layout, and JavaScript the behaviour. Keeping them separate makes the code easier to change. For example, the JavaScript only adds a class is-complete, and the CSS decides what a completed task looks like.

**FOX:** Third: the DOM and events are the core of dynamic pages. We keep our data in a state object, we render the DOM from that state, and we react to events. Event delegation lets one listener handle a list whose items change all the time.

**RED PANDA:** Fourth: trust the server, not the client. Validate in the browser for a good user experience, but validate again on the server for correctness. Escape any user-provided text before inserting it as HTML. And never put secrets into the frontend code.

**FOX:** You may have noticed that even our small plain JavaScript application already needs quite a lot of manual work: keeping the DOM in sync with the state, building HTML strings, escaping, wiring events, handling loading and errors. This is exactly the motivation for frameworks such as Angular, which we will see in part three. But first, in part two, let us look at the backend that both frontends use.

## Slide 27 – Part 2

**RED PANDA:** Part two is about the backend. Our topics are focused on the frontend, but a frontend without data is only half of an application, and the course expects us to explain the end-to-end request flow and persistence. So in this part we briefly explain the server that both of our frontends use.

**FOX:** We will look at the architecture of the Spring Boot application, the code of the REST controller, the database schema with the relationship between tasks and categories, the configuration of CORS, and finally how the whole system is packaged with Docker and deployed on a public server. The goal is that after this part, every arrow in our architecture diagram is clear.

## Slide 28 – Spring Boot layers

**RED PANDA:** The backend is a Spring Boot 3 application written in Java 21. It is organised in layers, and each layer has one responsibility.

**FOX:** At the top is the REST controller, TaskController and CategoryController. Controllers are the entry point for HTTP requests. They map URLs and methods to Java methods, read query parameters and JSON bodies, validate the input, and return objects that Spring converts to JSON. They also decide about status codes, for example 201 Created for POST or 204 No Content for DELETE.

**RED PANDA:** Below the controller is the repository. TaskRepository is just an interface that extends JpaRepository. We do not write its implementation. Spring Data JPA generates it at runtime, including standard methods such as save, findById, existsById and deleteById. It can also generate queries from method names. For example, findByCategory underscore IdAndCompletedOrderByCreatedAtDesc returns tasks of a given category with a given completed flag, newest first. The annotation EntityGraph tells Hibernate to load the category together with the task in one query, which avoids the so-called N plus one problem.

**FOX:** The entities, Task and Category, are Java classes annotated with Entity. Hibernate maps them to the tables tasks and categories. The field category in Task is annotated with ManyToOne and JoinColumn category_id, which is exactly the foreign key in the database.

**RED PANDA:** In a larger application there would also be a service layer between the controller and the repository, containing the business logic. Our Task Manager is small, so the controllers call the repositories directly. This is a conscious simplification. If the business rules grew, for example notifications or permissions, we would extract them into a service. In our Java CRUD project from the laboratory we used the full controller, service, repository structure.

## Slide 29 – The REST controller

**RED PANDA:** Here is a shortened version of the TaskController.

**FOX:** The annotation RestController tells Spring that this class handles HTTP requests and that the return values should be written into the response body as JSON. RequestMapping sets the common path slash api slash v1 slash tasks.

**RED PANDA:** The list method is annotated with GetMapping, so it handles GET requests. Its parameters are annotated with RequestParam. The first one is mapped to the query parameter category underscore id, the second one to completed. Both are optional, which is why the types are the wrapper classes Long and Boolean, which can be null, and not the primitive types. Depending on which filters are present, the method calls a different repository method.

**FOX:** The create method handles POST. The annotation ResponseStatus CREATED sets the status code to 201. The parameter annotated with RequestBody is filled from the JSON body of the request. Before saving, the controller validates the title. If it is missing or blank, it throws a ResponseStatusException with status BAD_REQUEST and a message. Similar checks exist for an unknown category, which also gives 400, and for a missing task in PATCH and DELETE, which gives 404 NOT_FOUND.

**RED PANDA:** The responses are not the entities themselves but data transfer objects, implemented as Java records, for example TaskResponse. This is a good practice. The DTO defines exactly which fields are part of the API contract, here including category_name and created_at, and the internal entity can change without breaking the clients.

**FOX:** Finally, there is a global exception handler annotated with ControllerAdvice. It catches these exceptions and converts them into a JSON response with a timestamp and a message. This is why the frontends can show a meaningful error message to the user.

## Slide 30 – Database schema: one category, many tasks

**RED PANDA:** Now the persistence layer: the PostgreSQL schema from our file database dot sql.

**FOX:** The categories table has an id and a name. The id is a BIGINT generated by the database as an identity column, and it is the primary key, which means it uniquely identifies each row. The name is required, NOT NULL, and UNIQUE, so two categories cannot have the same name. This unique constraint is the reason why the API returns 409 Conflict for duplicates.

**RED PANDA:** The tasks table has its own generated primary key, a required title, an optional description, a completed flag with the default value false, and the creation time with the default value NOW.

**FOX:** The most important column is category_id. It is a foreign key: REFERENCES categories of id. The database guarantees that every value in this column is either null or the id of an existing category. It is impossible to save a task that points to a category that does not exist. This creates a one-to-many relationship: one category can have many tasks, and each task belongs to at most one category.

**RED PANDA:** The clause ON DELETE SET NULL defines what happens when a category is deleted: the tasks are not deleted, but their category_id becomes null, so they become uncategorized. Another option would be ON DELETE CASCADE, which would delete the tasks too. We chose SET NULL because losing tasks would be surprising for users.

**FOX:** The file also creates indexes on category_id and on completed, because these are the columns we filter by. And the last line shows the JOIN that combines the two tables. We use LEFT JOIN so that tasks without a category are also returned. In the Java code, Hibernate generates an equivalent join because of the EntityGraph annotation, and the result is the category_name field in the JSON.

## Slide 31 – CORS and same origin

**RED PANDA:** One topic causes more confusion than almost any other in web development: CORS, Cross-Origin Resource Sharing. Since we have two frontends, we have to understand it.

**FOX:** An origin is the combination of scheme, host and port. https colon slash slash jajakoob dot coffeedev dot dev is one origin. http colon slash slash localhost colon 4200 is a different origin. For security reasons, browsers apply the same-origin policy: a script loaded from one origin may send requests to another origin, but it may not read the response, unless the server explicitly allows it with special headers such as Access-Control-Allow-Origin.

**RED PANDA:** Our plain JavaScript frontend is served by the same Spring Boot application as the API. Gradle copies the HTML, CSS and JavaScript files into the static resources of the application. So the page and the API share the same origin, and fetch of slash api slash v1 slash tasks simply works without any CORS configuration.

**FOX:** The Angular development server runs on localhost port 4200. If the Angular application called the API on the remote domain directly, the browser would block the response and show a CORS error in the console. There are two solutions. During development, we use the proxy of the Angular development server: the browser sends the request to localhost 4200, which is the same origin, and the development server forwards it to the real API. For a deployed Angular application on another domain, the server must allow that origin. Our backend has a WebConfig class that reads the list of allowed origins from the environment variable CORS_ALLOWED_ORIGINS.

**RED PANDA:** Remember: CORS is enforced by the browser, not by the server. That is why the same request works in curl or Postman, but fails in the browser. If you see this pattern, think CORS.

## Slide 32 – Deployment: Docker on a public server

**RED PANDA:** How does the application get to the public internet? We use Docker and Docker Compose on a server that runs twenty-four hours a day.

**FOX:** The Dockerfile has two stages. The first stage uses an image with the full JDK 21 and runs the Gradle wrapper to build an executable jar file with the bootJar task. The second stage starts from a smaller image that contains only the Java runtime, copies the jar and defines the command java dash jar app dot jar. This multi-stage build keeps the final image small and does not ship the build tools.

**RED PANDA:** The docker-compose file defines two services. The first one is our task-manager application, built from the Dockerfile and published on port 8080. The second one is the official postgres version 15 image. The database files are stored in a named volume, so the data survives restarts and updates of the containers. On the first start, the database executes our database dot sql file, which creates the tables and the default categories. A health check makes sure that the application starts only after PostgreSQL is ready to accept connections.

**FOX:** The configuration is passed through environment variables, such as the database URL, the user and the password. The real values live in a dot env file on the server, which is never committed to Git. In the repository we only keep a dot env dot example file with placeholder values. This is how we follow the rule that no secrets may be committed.

**RED PANDA:** HTTPS is handled in front of the application container, by a reverse proxy with a TLS certificate configured on the server, so the users can access it securely at https colon slash slash jajakoob dot coffeedev dot dev. The restart policy unless-stopped makes Docker start the containers again automatically after a reboot of the server.

## Slide 33 – Part 3

**RED PANDA:** We are now starting part three, which corresponds to topic B06, Angular Fundamentals.

**FOX:** In part one we built the user interface by hand: we kept the state in an object, generated HTML strings, escaped them, attached event listeners and re-rendered the list after every change. It works well for a small application, but as an application grows, this manual work becomes hard to maintain.

**RED PANDA:** Angular is a framework that takes over much of this work. In this part we rebuild the same Task Manager in Angular. It talks to exactly the same REST API, so we can concentrate on the frontend concepts. We will cover the Angular CLI and the project structure, components and templates, the built-in control flow, signals, services and dependency injection, routing, reactive forms and the HttpClient. For every concept we show the real code from the folder examples slash angular-frontend in our repository.

## Slide 34 – Why a framework? Vanilla JS vs Angular

**RED PANDA:** Why do we need a framework at all, if plain JavaScript can do everything? Let us compare.

**FOX:** In the vanilla version, we update the DOM manually. Every time the data changes, we must remember to call renderTasks and update every counter. If we forget one place, the screen shows outdated data. In Angular, the template is declarative. We describe what the screen should look like for the given data, and Angular keeps the DOM in sync automatically when the data changes.

**RED PANDA:** In the vanilla version, we must escape user text ourselves before using innerHTML. In Angular templates, interpolation with double curly braces always escapes the value, so the most common XSS mistake is prevented by default.

**FOX:** In the vanilla version, all the state lives in one global object. In Angular, the state lives in components and services, and changes are tracked with signals, which we will look at in a moment.

**RED PANDA:** In the vanilla version, we attach event listeners in JavaScript and must find the elements first. In Angular we write event bindings directly in the template, for example click equals toggle of task.

**FOX:** And finally, Angular provides a complete, consistent toolset: a component model, dependency injection, a router, two form systems, an HTTP client, testing utilities and a build system. A team of developers can find their way in any Angular project, because the structure is always similar.

**RED PANDA:** The cost is complexity: there is more to learn, there is a build step, and the downloaded bundle is larger than our few kilobytes of plain JavaScript. For a single small page, plain JavaScript can be the better choice. For applications with many screens, forms and developers, a framework pays off.

## Slide 35 – Angular CLI and project structure

**RED PANDA:** Angular projects are created and managed with the Angular CLI, the command line interface. We used Angular version 22.

**FOX:** The command ng new creates a new project with all the configuration. We chose routing and plain CSS. The command ng serve starts a development server on port 4200, which rebuilds the application and reloads the browser automatically after every change. The command ng build creates an optimised production build in the dist folder: a few JavaScript and CSS files and an index dot html, which can be hosted on any static web server. The command ng test runs the unit tests. In the current Angular version, the default test runner is Vitest.

**RED PANDA:** Angular applications are written in TypeScript, a superset of JavaScript with static types. Types catch many mistakes already during compilation, for example when we misspell a property of a task or pass a string where a number is expected.

**FOX:** Let us look at the structure of our project. main dot ts is the entry point. It calls bootstrapApplication with the root component App and the application configuration. index dot html contains only the app-root element, which Angular replaces with the root component. app dot config dot ts registers global providers: the router and the HttpClient. app dot routes dot ts maps URLs to components.

**RED PANDA:** We organised our own code into feature folders. The core folder contains the TypeScript interfaces for tasks and categories and the TaskApiService, which communicates with the backend. The tasks folder contains the task list and the task form. Then there is the categories page and the statistics page.

**FOX:** Modern Angular uses standalone components. In older versions every component had to be declared in an NgModule. Today a component declares its own dependencies in the imports array, which makes the code simpler.

## Slide 36 – Components: class + template + selector

**RED PANDA:** The basic building block of every Angular application is the component. A component is a piece of the user interface with its own logic, template and styles. Our application consists of components: the root App component with the navigation, the TaskList, the TaskForm, the CategoryPage and the StatisticsPage.

**FOX:** A component is a TypeScript class decorated with the Component decorator. The decorator contains metadata. The selector is the name of the HTML element that represents the component, here app-task-list. The imports array lists what the template uses, for example the RouterLink directive for navigation links. The templateUrl points to the HTML template.

**RED PANDA:** The class contains the state and the logic. In our TaskList, we have the list of tasks, a loading flag and an error message. They are declared as signals, which we will explain on the next slides. The keyword protected means that the template can use them, but other classes cannot. The keyword readonly means that the reference to the signal never changes, only its value.

**FOX:** The first line of the class uses the function inject to get an instance of TaskApiService. This is dependency injection, also coming up soon.

**RED PANDA:** The class implements the interface OnInit and therefore has a method ngOnInit. This is a lifecycle hook. Angular calls it once, after the component has been created and its inputs have been set. This is the right place to start loading data, so we call reload there. Other lifecycle hooks exist, for example ngOnDestroy, which is called before the component is removed, and is useful for cleaning up.

**FOX:** The important idea is the separation: the class decides what the data is, and the template decides how it is displayed. There is no code that searches for elements with querySelector anymore.

## Slide 37 – Templates: bindings and control flow

**RED PANDA:** This slide shows two templates: the template of the TaskList component at the top, and the template of the TaskItem component, which displays one task, at the bottom. Compare them with the renderTasks function from part one: they describe the same list, but declaratively.

**FOX:** Since Angular 17 there is a built-in control flow. At-if displays a block only when the condition is true, and at-else provides the alternative. Here we show the loading message while the request is running, and the list afterwards. At-for repeats a block for every element of a collection. The track expression is mandatory. It tells Angular how to identify an item, here by its id. When the list is reloaded, Angular uses the id to reuse the existing DOM elements and only updates what really changed, the optimisation we had to give up in the vanilla version. At-empty defines what is shown when the list is empty.

**RED PANDA:** In the TaskItem template, interpolation with double curly braces displays a value as text, for example the title. The value is always escaped, so even a title that contains HTML tags is displayed as plain text. The XSS problem from part one is solved by default, and we even have a unit test that proves it.

**FOX:** The vertical bar is a pipe. The date pipe formats the creation timestamp from the API, an ISO string, into a readable day, month, year, hours and minutes. Pipes transform values for display without changing the data.

**RED PANDA:** Round brackets mean event binding: click calls toggled dot emit with the current task. Square brackets mean property binding: routerLink receives an array that builds the URL of the edit page for this particular task. Notice that we do not need data attributes or event delegation: the template always knows which task a button belongs to.

## Slide 38 – Component communication: input() and output()

**RED PANDA:** Real interfaces are built from small components nested inside bigger ones. In our client, the TaskList component contains one TaskItem component for every task. How do these components communicate?

**FOX:** The rule is simple: data flows down, events flow up.

**RED PANDA:** Data flows down through inputs. In the TaskItem class, the function input dot required declares an input called task of type Task. Required means the parent must always provide it. The categories input is optional and has a default value, an empty array. Inputs are signals, so the template reads them with parentheses, for example task with parentheses dot title. In the parent template, we pass the values with property binding: task in square brackets equals task.

**FOX:** Events flow up through outputs. The function output declares an event that the component can emit. TaskItem has three outputs: toggled, deleted and categoryChanged. When the user clicks the toggle button, the child calls toggled dot emit with the task. In the parent template we listen to it with event binding: toggled in round brackets equals toggle of dollar event. The special variable dollar event contains the emitted value.

**RED PANDA:** Why not let the TaskItem call the API itself? Because then it would be harder to reuse and to test, and the list would not know that it should reload. With this design, TaskItem is a presentational component: it only displays a task and reports what the user did. TaskList is the container component: it owns the data, talks to the service and decides what happens.

**FOX:** This separation also makes testing easy. Our TaskItem test sets the input with setInput, clicks the button and checks that the output emitted the right task, without any HTTP or service involved.

## Slide 39 – Signals: reactive state

**RED PANDA:** In the vanilla version we had to call renderTasks after every change. How does Angular know when to update the screen? In modern Angular the answer is signals.

**FOX:** A signal is a wrapper around a value that notifies interested consumers when the value changes. We create it with the function signal and an initial value, for example an empty array of tasks. We read the value by calling the signal like a function: tasks with parentheses. We change it with set, which replaces the value, or with update, which computes the new value from the previous one.

**RED PANDA:** When a template reads a signal, Angular remembers this dependency. When the signal changes, Angular knows exactly which parts of which templates must be refreshed. This is called fine-grained reactivity. In our application, after the tasks are loaded we simply call this dot tasks dot set with the new list, and the template updates by itself.

**FOX:** The second important function is computed. A computed signal derives its value from other signals. In the StatisticsPage, stats is computed from the tasks and the categories by calling the pure function calculateStatistics. Angular tracks which signals were read during the computation. When the tasks or the categories change, stats is recalculated automatically, and only then. The result is cached, so reading it many times in the template is cheap.

**RED PANDA:** This is a very clean way to think about state: the source data lives in writable signals, and everything else, such as counters, percentages, or filtered lists, is computed from it. You never have to remember to update a counter after changing the list, which was a real risk in the vanilla version.

**FOX:** Our project uses the default configuration of Angular 22, which is zoneless. Change detection is driven by signals and events instead of the older zone dot js library.

## Slide 40 – Services and dependency injection

**RED PANDA:** Components should focus on the user interface. Code that is needed in several places, such as communication with the API, belongs in a service.

**FOX:** A service is a plain TypeScript class decorated with Injectable. Our TaskApiService contains all the HTTP calls: getting tasks with filters, creating, updating and deleting tasks, and getting and creating categories. The task list, the task form, the category page and the statistics page all use this one service. If the API changes, for example the base path, we change it in one place.

**RED PANDA:** How do the components get an instance of the service? Through dependency injection, DI. Instead of creating the service with new, a component declares that it needs it, by calling inject of TaskApiService. Angular's injector creates the instance and passes it in. The option providedIn root means that there is one shared instance for the whole application, a singleton.

**FOX:** The service itself also uses DI. It injects HttpClient, which Angular provides because we registered provideHttpClient in the application configuration. And it injects API_BASE_URL, which is an InjectionToken. Tokens are used for values that are not classes, such as configuration strings. Our token has a default factory returning slash api slash v1.

**RED PANDA:** Why is DI so useful? First, loose coupling: the component does not know how the service is created. Second, configuration: we could provide a different API_BASE_URL for production without changing any component. Third, and very importantly, testing: in a unit test we can replace the real service with a fake one that returns prepared data, so we can test the component without a running backend. We will use exactly this technique in the test section.

## Slide 41 – From main.ts to pixels: how Angular starts

**RED PANDA:** Now that we know components, services and dependency injection, let us see how an Angular application actually starts in the browser. This connects the Angular concepts back to the browser fundamentals from part one.

**FOX:** Step one: the browser requests index dot html. This file is almost empty. Its body contains just one custom element, app-root, plus the script tags generated by the build.

**RED PANDA:** Step two: the browser downloads and runs the main JavaScript bundle. Its entry point is main dot ts, which calls bootstrapApplication with the root component App and the application configuration.

**FOX:** Step three: Angular creates the root injector from the providers in app dot config dot ts: the router with our routes, the HttpClient, and the global error listeners. From now on, any component or service can inject these.

**RED PANDA:** Step four: Angular creates the App component and replaces the app-root element with its template: the top bar, the navigation and the router outlet. The router reads the current URL from the browser, for example slash tasks.

**FOX:** Step five: the route for slash tasks uses loadComponent, so the browser downloads the small JavaScript chunk containing the TaskList component. Only now is this code loaded.

**RED PANDA:** Step six: the router creates the TaskList component inside the router outlet. Angular injects the TaskApiService, calls ngOnInit, and the component starts loading the data. The template shows the loading message.

**FOX:** Step seven: when the HTTP response arrives, the component sets the tasks signal. Angular knows which parts of the template depend on this signal and updates exactly those DOM nodes. The list appears.

**RED PANDA:** So in the end, Angular does what we did manually in part one: it loads data with HTTP and updates the DOM. The difference is that this process is organised, automatic and the same in every Angular application.

## Slide 42 – HttpClient and Observables

**RED PANDA:** Angular's HttpClient is the equivalent of fetch, with several advantages.

**FOX:** First, requests are typed. http dot get with the type parameter Task array tells TypeScript what the response contains, so the rest of the code is type-checked.

**RED PANDA:** Second, HttpClient handles JSON automatically. We pass a JavaScript object as the body, and it is serialized to JSON with the right Content-Type header. The response is parsed for us. Compare this with the manual JSON dot stringify and response dot json in part one.

**FOX:** Third, query parameters are built with HttpParams. In getTasks we add category_id and completed only when the filters are set. HttpParams takes care of encoding the values in the URL. The same technique is used for the id parameter of PATCH and DELETE, because our API expects the id as a query parameter.

**RED PANDA:** Fourth, and unlike fetch, HttpClient treats HTTP error statuses as errors. A 400 or 404 response goes into the error path. In our service we use the RxJS operator catchError and convert the HttpErrorResponse into a simple Error with a readable message, which we show on the next slide.

**FOX:** HttpClient methods return an Observable from the RxJS library, not a Promise. An Observable is lazy: the request is not sent until somebody calls subscribe. In the component, we subscribe and pass two callbacks. Next receives the data, and we put it into the tasks signal. Error receives the error, and we put the message into the error signal. The template then shows either the list or the error message.

**RED PANDA:** For a single HTTP request, an Observable emits one value and completes, so it behaves similarly to a Promise. The real power of RxJS shows with streams of events, cancellation and combining requests. For example, our statistics page uses forkJoin to load tasks and categories in parallel, the equivalent of Promise dot all.

## Slide 43 – Error handling: user-friendly messages

**RED PANDA:** Error handling is often forgotten in tutorials, but in a real application it is essential. Users need to know when something went wrong and what they can do.

**FOX:** All HTTP calls in our service go through the same catchError and the same function, toUserMessage. This function looks at the HttpErrorResponse and creates a readable message.

**RED PANDA:** The first case is status zero. Angular reports status zero when no HTTP response was received at all. This happens when the server is down, when there is no internet connection, or when the browser blocked the response because of CORS. In this case there is no message from the server, so we tell the user that the server cannot be reached.

**FOX:** In all other cases, the server did respond, with a 4xx or 5xx status. Our Spring Boot backend sends a JSON body with a message field, created by the global exception handler. We include the status code and this message, for example HTTP 404 colon Task not found, or HTTP 400 with the message about the empty title. If there is no message in the body, we fall back to the status text.

**RED PANDA:** Having this logic in one function has two advantages. All error messages in the application look consistent, and the function is easy to test, as we will see.

**FOX:** In the components, the error path of subscribe stores the message in the error signal, and the template displays it in a paragraph with role alert. The role alert makes screen readers announce the message immediately. The loading flag is reset in both the success and the error path, so the user is never stuck with an endless loading indicator.

**RED PANDA:** Good error handling is also part of the grading criteria for the advanced track: error scenarios should be visible and explained, and this is how we handle them.

## Slide 44 – Routing and lazy loading

**RED PANDA:** A single-page application still has several screens, and each screen should have its own URL, so that users can bookmark it, share it and use the back button. This is the job of the Angular router.

**FOX:** The routes are an array of objects. Each route has a path and the component to show. The empty path redirects to tasks. The path tasks shows the TaskList. The path tasks slash new shows the TaskForm for creating, and tasks slash colon id slash edit shows the same TaskForm for editing. The part colon id is a route parameter: for the URL tasks slash 5 slash edit, the id is 5. Finally, the double asterisk is a wildcard that catches unknown URLs and redirects them to the list.

**RED PANDA:** We use loadComponent with a dynamic import instead of referencing the component directly. This is lazy loading. The build tool puts each lazily loaded component into a separate JavaScript file, a chunk, which is downloaded only when the user navigates to that route. The initial download is therefore smaller and the application starts faster. In the output of ng build you can see separate chunks for task-list, task-form, category-page and statistics-page.

**FOX:** We registered the router with the option withComponentInputBinding. With this option, route parameters are passed into component inputs automatically. Our TaskForm declares an input called id, and for the edit route Angular fills it with the value from the URL. If the input is empty, the form is in create mode.

**RED PANDA:** In the templates, we navigate with the routerLink directive instead of a normal href. The router changes the URL and swaps the component inside the router-outlet element, without reloading the page. The directive routerLinkActive adds the class active to the link of the current page, which we use to highlight it in the navigation bar.

## Slide 45 – Reactive forms and validation

**RED PANDA:** Angular offers two ways to build forms: template-driven forms and reactive forms. We use reactive forms, which are recommended for anything more than a trivial form, because the form model is defined in TypeScript, is fully typed and is easy to test.

**FOX:** The form is a FormGroup created with the FormBuilder. It has three controls. The title control starts with an empty string and has two validators: required and maxLength 120. The description has a maxLength of 500. The categoryId is a number or null. Thanks to the typing, getRawValue returns an object where the title is a string and the categoryId is a number or null, and TypeScript checks how we use it.

**RED PANDA:** In the template, the form element is bound with formGroup, and each input with formControlName. Angular keeps the input values and the form model in sync in both directions.

**FOX:** The validation state is available in the code and in the template. In the template we show the message Title is required only when the title control has the error required and has been touched, so the user does not see errors before they have interacted with the field.

**RED PANDA:** The save method is called on submit. If the form is invalid, we mark all controls as touched, which displays all the error messages, and we stop. Nothing is sent to the server. If the form is valid, we read the values, trim the strings, convert an empty description to null, and build the payload in the format of the API.

**FOX:** The same component handles both create and edit. If the id input is set, we call updateTask with PATCH; otherwise createTask with POST. On success we navigate back to the list. On error, the message from the server is shown in the form. Remember: this client-side validation improves the user experience, but the server still validates the same rules.

## Slide 46 – Configuration: providers and the dev proxy

**RED PANDA:** This slide shows how the application is configured.

**FOX:** The file app dot config dot ts contains the list of global providers. provideBrowserGlobalErrorListeners reports uncaught errors. provideRouter registers our routes with component input binding. provideHttpClient makes HttpClient available for injection, and the option withFetch tells it to use the browser's fetch API internally. So, in the end, Angular sends exactly the same kind of requests as our vanilla code from part one, just with a more convenient interface on top.

**RED PANDA:** The second file, proxy dot conf dot json, solves the CORS problem from part two during development. Our Angular service sends requests to the relative path slash api slash v1. When we run ng serve, the page is on localhost 4200. The development server is configured with this proxy file, so every request that starts with slash api is forwarded to the deployed backend at jajakoob dot coffeedev dot dev. The option changeOrigin rewrites the Host header so that the remote server accepts the request.

**FOX:** From the browser's point of view, the page and the API are on the same origin, localhost 4200, so no CORS headers are needed. And because the proxy points at the real deployed API, the Angular client works with the same data as the vanilla client. A task created in one frontend appears in the other one after a refresh.

**RED PANDA:** If you want to run the backend locally instead, you change the target to http colon slash slash localhost colon 8080 and set secure to false.

**FOX:** For a production deployment of the Angular build on a different domain, there are two options: serve it from the same server as the API, behind the same origin, or configure the allowed origin in the backend with CORS_ALLOWED_ORIGINS. As always, the frontend configuration contains only public information, the URL of the API, and no secrets.

## Slide 47 – Demo 3 · The Angular client

**RED PANDA:** Time for the third demonstration: the Angular client.

**FOX:** We open a terminal in the folder examples slash angular-frontend. The first time, we install the dependencies with npm ci, which installs the exact versions from the lock file. Then we start the development server with npm start, which runs ng serve with our proxy configuration. After a few seconds the terminal shows that the application is available on localhost port 4200.

**RED PANDA:** We open this address in the browser. The router redirects us from the root to slash tasks, and we see the list of tasks loaded from the deployed API. These are the same tasks as in the vanilla frontend.

**FOX:** We try the filters: we choose a category, then the status Incomplete. Each change sends a new GET request with query parameters. We toggle a task and change its category directly in the list with the small select.

**RED PANDA:** Then we click New task. The URL changes to slash tasks slash new. If we click Add task with an empty title, the message Title is required appears, and in the Network tab we can confirm that no request was sent. We type a title, choose a category and save. The router takes us back to the list, and the new task is there.

**FOX:** Next we click Edit on a task. The URL is slash tasks slash its id slash edit, and the form is filled with the current values. We change the title and save, which sends a PATCH request.

**RED PANDA:** On the Statistics page, the numbers are computed with the computed signal, and the Refresh Statistics button loads the data again.

**FOX:** Finally, we look at the Network tab. The requests are the same as in the vanilla version: GET, POST, PATCH and DELETE on slash api slash v1. The backend does not know and does not care which frontend is calling it.

## Slide 48 – Part 4

**RED PANDA:** We are now in the last part, part four, which is about quality.

**FOX:** A working demo is not enough. We need to know that the application keeps working after changes, we need to build and deploy it in a reproducible way, and we need to understand its limitations. So in this part we show the automated tests of the Angular client, the production build, a fair comparison of the two frontends with real numbers, a troubleshooting guide for the most common problems, and an honest list of the limitations we know about. Then we summarise the presentation.

## Slide 49 – Testing the service with HttpTestingController

**RED PANDA:** Let us start with testing. The most important class in our Angular client is the TaskApiService, because it defines how we talk to the backend. If the service sends a wrong URL or a wrong parameter name, nothing works. So we test it first.

**FOX:** Angular provides HttpTestingController for this purpose. In the test configuration, we register provideHttpClient together with provideHttpClientTesting. This replaces the real network layer with a fake one. No request leaves the test, and no backend is needed.

**RED PANDA:** In the first test, we call getTasks with category one and completed false and subscribe. Then we ask the testing controller to expect exactly one request to the URL slash api slash v1 slash tasks. We check that the method is GET and that the query parameters category_id and completed have the right values. This test protects the API contract: if somebody renamed category_id to categoryId by mistake, the test would fail immediately. Finally, we flush the request, which means we give it a fake response, here an empty array.

**FOX:** In the second test, we check the error path. We call deleteTask with a non-existing id and subscribe with an error callback. We flush a response with the status 404 and the body message Task not found, exactly like our backend would send. Then we check that the service converted it into the readable message HTTP 404 colon Task not found.

**RED PANDA:** There are more tests in the same file. One checks that empty filters are not sent at all. One checks that update uses PATCH with the id as a query parameter. One checks that create uses POST. And one simulates a network error and checks the message about the unreachable server.

**FOX:** After each test, http dot verify makes sure that no unexpected requests were sent.

## Slide 50 – Testing a component and pure logic

**RED PANDA:** This slide shows two other kinds of tests.

**FOX:** The first kind is a component test of the TaskForm. Here we use the power of dependency injection. We do not want the form to call the real API, so we create a fake object called api with the same methods as TaskApiService. The methods are mock functions created with vi dot fn from Vitest, and they return Observables with prepared data, created with the RxJS function of. In the test configuration, we provide this fake under the token TaskApiService. When the component calls inject of TaskApiService, it receives our fake.

**RED PANDA:** In the test, we create the component, wait until it is stable, and then click the real submit button in the rendered DOM, without typing a title. We then check two things: that createTask was not called, so nothing was sent to the server, and that the text Title is required is visible. This test checks the validation from the user's point of view.

**FOX:** A second test in the same file types a title with spaces around it, submits the form, and checks that createTask was called with the trimmed title, a null description and a null category. This verifies the conversion from form values to the API format, which, as we saw in part one, is a common source of bugs.

**RED PANDA:** The second kind is a test of pure logic. The function calculateStatistics takes tasks and categories and returns numbers. It has no dependencies, so the test simply calls it with prepared data and compares the result: total four, completed two, fifty percent, and the counts per category including tasks without a category. Moving logic into pure functions like this is a good design decision, because it makes the logic trivial to test.

## Slide 51 – Verification results

**RED PANDA:** Here are the results of our verification.

**FOX:** When we run ng test in the folder of the Angular client, Vitest executes eleven tests in four test files: six tests for the TaskApiService, two for the TaskForm component, one for the TaskItem component and two for the statistics function. All eleven pass. Running the whole suite takes about one second, so it can be executed after every change.

**RED PANDA:** When we run ng build, the production build is created. The initial bundle, which the browser must download before the application starts, is about 287 kilobytes of raw JavaScript and CSS, and about 78 kilobytes when compressed for transfer. In addition, there are separate lazy chunks for the task list, the task form, the category page and the statistics page, each only a few kilobytes. They are downloaded when the user first visits the corresponding route.

**FOX:** Besides the automated tests, we also verified the application manually with a documented scenario, which is described in the README: loading the list, filtering by category and status, creating a task with and without a title, editing a task, toggling it, deleting it, adding a category, checking the statistics, and refreshing the page to confirm that the data persists in PostgreSQL. We also checked the error case with a non-existing task id, which returns 404.

**RED PANDA:** For the backend, the Spring Boot project currently has only the default test that checks that the application context starts. Integration tests for the REST endpoints, for example with MockMvc and a test database, would be a valuable extension, and we list this honestly in the limitations.

**FOX:** All the commands needed to reproduce these results are written in the README, so anybody can run them from a clean checkout of the repository.

## Slide 52 – Demo 4 · Running the tests and the build

**RED PANDA:** In the fourth demonstration, we run the verification ourselves.

**FOX:** We open the terminal in the folder of the Angular client. If the dependencies are not installed yet, we run npm ci. Then we run npm test with the option watch equals false, so the tests run once and the command finishes. Vitest prints the names of the four test files and the summary: eleven tests passed. The whole run takes around one or two seconds.

**RED PANDA:** Now let us see a test fail on purpose, because a test that can never fail is useless. In the TaskApiService we change the name of the query parameter category underscore id to categoryId, as if somebody made a refactoring mistake. We run the tests again. The test sends filters as query parameters fails, and the output shows that the expected value was one, but the received value was null. The test has caught a change that would break the communication with the backend. We undo the change, and all tests pass again.

**FOX:** Next, we run npm run build. The Angular build prints a table of the generated files. In the section Initial chunk files we see the main bundle with the total size of about 287 kilobytes raw and about 78 kilobytes estimated transfer size. In the section Lazy chunk files there are separate files for the task list, the task form, the category page and the statistics page, matching our lazy routes.

**RED PANDA:** Finally, we open the dist folder. It contains only static files: index dot html, JavaScript files and a CSS file. This confirms that the Angular application does not need a Node.js server in production. Any static web server, or our Spring Boot application, can deliver it.

## Slide 53 – Build and deployment of the Angular client

**RED PANDA:** How do we build and deploy the Angular client?

**FOX:** First, we install the dependencies with npm ci. Unlike npm install, npm ci installs exactly the versions written in the package-lock file, and fails if the lock file and package dot json do not match. This makes the build reproducible on every machine. Then we run the tests once, without watch mode, and finally npm run build.

**RED PANDA:** The result in the dist folder is a set of static files: index dot html, JavaScript chunks and CSS. There is no Node server at runtime. These files can be hosted anywhere that can serve static files.

**FOX:** There are two deployment options. Option A is to serve the Angular files from the same origin as the API, for example by copying them into the static resources of the Spring Boot application, as we already do with the vanilla frontend. The advantage is that there is no CORS configuration at all, and relative URLs such as slash api slash v1 just work.

**RED PANDA:** Option B is a separate static hosting service, such as GitHub Pages, Netlify or Vercel. Then the frontend and the API have different origins, so the backend must allow the frontend domain through the CORS_ALLOWED_ORIGINS variable, and the API base URL must be set to the full address of the API, which is easy thanks to our API_BASE_URL injection token.

**FOX:** There is one more trap with single-page applications. If a user opens a deep link, for example slash tasks slash 5 slash edit, directly, the static server looks for a file at that path, does not find it, and returns 404. The server must be configured to return index dot html for all unknown paths, so that the Angular router can take over. This is called the SPA fallback.

## Slide 54 – Vanilla JS vs Angular: the same features, measured

**RED PANDA:** Now a fair comparison of the two frontends. Remember that they use the same API, so the differences really come from the frontend approach.

**FOX:** Code size. The vanilla client is very compact: about sixty lines of dense JavaScript and thirty-seven lines of HTML. The Angular client has about four hundred and thirty lines of TypeScript and one hundred and eighty lines of templates. Part of this difference is structure: separate files for components, services, models and routes, and more readable formatting. Part of it is extra functionality, such as routes for editing and statistics.

**RED PANDA:** Download size. The vanilla client is a few kilobytes and needs no build step. The Angular client requires a build, and its initial bundle is about seventy-eight kilobytes compressed, because it includes the framework itself. For most users on a normal connection this is fine, but it is a real cost.

**FOX:** Rendering and safety. Vanilla code builds HTML strings and must escape user text manually, and it must re-render after every change. Angular templates are declarative, escaping is automatic, and signals update only what changed.

**RED PANDA:** Navigation. The vanilla version is one page with dialogs. The Angular version has real URLs for each screen, so the back button and deep links work.

**FOX:** Forms and tests. Angular's reactive forms give typed values and declarative validators. And thanks to dependency injection, we could write unit tests easily, while the vanilla code, with its global state and direct DOM access, would be harder to test.

**RED PANDA:** Our conclusion: for a tiny tool, plain JavaScript is perfectly reasonable and very fast. As soon as there are several screens, more developers and the need for tests, the structure that Angular provides becomes worth its cost.

## Slide 55 – Troubleshooting guide

**RED PANDA:** This table is a practical troubleshooting guide based on the problems we actually met or expect.

**FOX:** If the console says that a request was blocked by CORS policy, the page and the API have different origins, and the server does not allow the page's origin. In development, use the proxy. In production, add the frontend origin to CORS_ALLOWED_ORIGINS.

**RED PANDA:** If Angular reports an error with status zero, no response was received. The server may be down, the network may be offline, or CORS may have blocked the response. Check in the Network tab whether the request was sent and what happened to it, and try the API URL directly in the browser or with curl.

**FOX:** A 400 Bad Request means the client sent something the server does not accept: an empty title, completed as a string instead of a boolean, or an unknown category id. Compare the Payload tab with the API contract.

**RED PANDA:** A 404 Not Found means the resource does not exist, for example the task was already deleted, or the URL is wrong, for example the slash api slash v1 prefix is missing.

**FOX:** A 500 Internal Server Error means the server failed. The browser cannot tell you why; look at the server logs. A common cause is a wrong database configuration, for example a wrong password in the environment variables.

**RED PANDA:** If a page is blank after refreshing a deep link, the static host does not have the SPA fallback to index dot html.

**FOX:** And if the list does not show the change after saving, the state was not updated. In vanilla JavaScript, check that load and render are called. In Angular, check that the new data is set into the signal, or that the list is reloaded after the mutation.

## Slide 56 – Security checklist for web frontends

**RED PANDA:** Before the summary, let us collect the security rules that appeared throughout the presentation into one checklist. These apply to any web frontend, with or without a framework.

**FOX:** First: no secrets in the client. Everything that is sent to the browser can be read by the user: the JavaScript bundle, the configuration files and the network traffic. So the frontend may contain only public information, such as the URL of the API or a publishable key designed to be public. Database passwords and private keys belong in environment variables on the server. In our project, they are in a dot env file on the server that is never committed, and the repository contains only a dot env dot example with placeholders.

**RED PANDA:** Second: escape output. Never insert user-provided text into the page as HTML without escaping it. Use textContent in plain JavaScript, or escape the text before using innerHTML, as our escapeHtml function does. In Angular, interpolation escapes automatically, and Angular also sanitises values bound to properties such as innerHTML. Avoid the functions that bypass this protection unless you really know why.

**FOX:** Third: validate twice. Client-side validation gives quick feedback, but it can be bypassed. The server must validate every request and answer with 400 for invalid input, as our controller does.

**RED PANDA:** Fourth: use HTTPS everywhere, so that data cannot be read or modified on the way. And configure CORS carefully: allow only the origins that really need access, and do not allow every origin with an asterisk when cookies or other credentials are involved.

**FOX:** None of these rules is complicated, but forgetting any one of them can expose user data. That is why we included them as part of the quality of the application.

## Slide 57 – Known limitations and next steps

**RED PANDA:** We want to be honest about the limitations of our solution. Finding them was itself a good exercise in reading code across the frontend and the backend.

**FOX:** First, error messages in the vanilla JavaScript client. Its api function reads the field error from the JSON body of an error response. However, our backend sends the field message. As a result, the vanilla client shows only a generic text such as Request failed, status 400, instead of the real reason. The fix is one word: read payload dot message. The Angular client already reads the message field, so it shows the real reason. This is a nice example of why the API contract must be documented and tested on both sides.

**RED PANDA:** Second, on the server, the global exception handler uses the method getMessage of ResponseStatusException. This method returns the status together with the reason, for example 400 BAD_REQUEST and then the text in quotes. Using getReason instead would return only the clean text Task title is required.

**FOX:** Third, the API does not have an endpoint to get a single task by id. Our Angular edit page therefore loads the list and finds the task in it. For a large number of tasks, a GET slash tasks slash id endpoint would be more efficient and more RESTful.

**RED PANDA:** Fourth, the backend has only the default context test. The next step would be integration tests with MockMvc, checking the status codes 201, 400 and 404, ideally against a real PostgreSQL started with Testcontainers.

**FOX:** Other possible extensions are user accounts with authentication, pagination, and deploying the Angular client next to the API on the public server.

## Slide 58 – Summary

**RED PANDA:** Let us summarise and come back to our four learning objectives.

**FOX:** The first objective was to explain the complete request flow. We followed one click through the whole system: the event in the browser, the HTTP request created by fetch or by Angular's HttpClient, the REST controller in Spring Boot, the repository and Hibernate, the SQL statement in PostgreSQL, the JSON response, and finally the update of the DOM. This flow is the same for both frontends.

**RED PANDA:** The second objective was to read and write front-end code. We covered the structure of HTML documents and forms, CSS selectors, the box model, flexbox, grid and media queries, and JavaScript with the DOM, events, event delegation, fetch, promises and async await, including the important security topic of escaping user input.

**FOX:** The third objective was to build an Angular client. We created standalone components with templates and the new control flow, managed state with signals and computed values, moved the API communication into a service, used dependency injection, defined routes with lazy loading and route parameters, built a typed reactive form with validation, and called the REST API with HttpClient, including consistent error handling.

**RED PANDA:** The fourth objective was to verify and troubleshoot. We wrote unit tests with HttpTestingController and fake services, built the application for production, compared both frontends with real numbers, went through a troubleshooting guide, and listed the known limitations with concrete fixes.

**FOX:** The most important lesson for us: frameworks change how we write the frontend, but they do not change the fundamentals. HTTP, the DOM and the browser's security rules are always underneath.

## Slide 59 – References

**RED PANDA:** These are the main sources we used to prepare this presentation. We relied primarily on official documentation.

**FOX:** For the web fundamentals, the MDN Web Docs from Mozilla are the best reference: they cover HTML elements, CSS properties, the JavaScript language, the DOM, the Fetch API and HTTP, with clear examples and browser compatibility tables.

**RED PANDA:** For Angular, we used the official documentation at angular dot dev, which describes standalone components, signals, dependency injection, the router, reactive forms, the HttpClient and testing. For Observables and operators, the RxJS documentation at rxjs dot dev.

**FOX:** For the backend, the Spring Boot and Spring Data JPA reference documentation, and the PostgreSQL documentation about constraints and foreign keys. For the tests, the Vitest documentation.

**RED PANDA:** And of course the course materials with the assessment requirements and the topic descriptions.

**FOX:** All the source code we showed is in our GitHub repository, in the examples folder, together with the instructions for running it, the screenshots and these slides with full speaker notes. The links to the repository, to the recording and to the PowerPoint file are in the README.

## Slide 60 – Thank you

**RED PANDA:** Thank you very much for watching our presentation.

**FOX:** We hope it showed that web development is not magic. Every web application, from a small task list to a large system, is built from the same pieces: HTTP requests and responses, HTML, CSS and JavaScript in the browser, an API on the server and a database behind it. Frameworks such as Angular build on top of these pieces and help us write larger applications in a structured and testable way.

**RED PANDA:** Once again, this presentation was prepared by the students with the IDs 71536 and 73705. The repository contains everything you need to run the demonstrations yourself: the Angular client with its tests, the reference to the Spring Boot backend and its database schema, the instructions and the screenshots.

**FOX:** Thank you, and goodbye.

