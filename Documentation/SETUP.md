# Running the practicals

## Setup
Install Node.js 20.19+ (or a newer supported release). From the repository root, run:

```sh
npm install
npm test
```

## JavaScript and Node
Run console examples with `node JavaScript/mapFilterReduce.js` or `node NodeJS/fileSystem.js`.
Open the HTML exercises in a browser. The form example only validates locally.

## Express
Start one server at a time: `node ExpressJS/studentCRUD.js`. It listens locally on port 3000 by default. Stop with Ctrl+C.
Try GET http://127.0.0.1:3000/students or use Postman to send POST with a JSON body such as `{"name":"Asha"}`.
Use the returned ID for GET, PUT (same JSON shape), and DELETE at `/students/:id`.
Data is stored in memory, so restarting clears it. The separate GET, POST, PUT and DELETE examples run independently.

## React
Run `npm run react:dev` and open the URL printed by Vite. The gallery includes five examples; CRUD data is local component state.
Run `npm run react:build` to check the production bundle.

## Original practicals
The original root-level HTML and JavaScript exercises are preserved. Open HTML files directly. To run the original Express exercise, use `node "MT-2 Pratical.js"` after installing dependencies.
