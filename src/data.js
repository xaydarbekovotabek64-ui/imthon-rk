// [savol, [variantlar], to'g'ri indeks, izoh, kod(ixtiyoriy)]
export const TRACKS={
cs:{name:'Computer Science',icon:'⌘',desc:'Data structures, complexity, OS',q:[
['Which structure gives O(1) average lookup, insert and delete?',['Balanced BST','Linked List','Hash Table','B-Tree'],2,'Hashing maps keys to buckets directly, so average access is constant.','const m = new Map();\nm.set("id", 1);\nm.get("id");'],
['Worst-case time complexity of quicksort?',['O(n log n)','O(n²)','O(n)','O(log n)'],1,'Repeatedly bad pivots (e.g. sorted input) give unbalanced partitions.'],
['Which protocol works at the OSI Transport Layer?',['HTTP','IP','TCP','Ethernet'],2,'TCP and UDP are Layer 4 protocols.'],
['What does the "I" in ACID stand for?',['Integrity','Isolation','Indexing','Idempotence'],1,'Isolation: concurrent transactions do not interfere.'],
['Which structure is FIFO?',['Stack','Queue','Heap','Tree'],1,'A queue serves the oldest element first.'],
['Binary search requires the array to be…',['Unique','Sorted','Even-length','Hashed'],1,'It halves the range, which only works on sorted data.'],
['Which problem do mutexes prevent?',['Memory leaks','Race conditions','Stack overflow','Deadcode'],1,'A mutex serialises access to shared state.'],
['Height of a balanced BST with n nodes?',['O(n)','O(log n)','O(1)','O(n²)'],1,'Each level roughly halves the remaining nodes.']]},
js:{name:'JavaScript & React',icon:'{ }',desc:'Closures, event loop, hooks',q:[
['What does typeof null return?',['"null"','"undefined"','"object"','"number"'],2,'A historical quirk of JavaScript.'],
['Which hook runs after render for side effects?',['useMemo','useEffect','useRef','useId'],1,'useEffect runs after the browser paints.'],
['Where does process.nextTick() run?',['Timers phase','Poll phase','Before the loop continues','Check phase'],2,'The nextTick queue drains right after the current operation.'],
['Output of 0.1 + 0.2 === 0.3 ?',['true','false','NaN','Error'],1,'Floating-point rounding makes it 0.30000000000000004.'],
['Why add a "key" prop in lists?',['Styling','Stable identity for diffing','Faster CSS','SEO'],1,'Keys let React match items between renders.'],
['What does Promise.all do on one rejection?',['Waits for all','Rejects immediately','Ignores it','Retries'],1,'It rejects with the first rejection reason.'],
['Which creates a closure?',['A function remembering outer scope','A class','A loop','A JSON object'],0,'Inner functions keep access to outer variables.','const add = a => b => a + b;\nadd(2)(3);'],
['What is the virtual DOM?',['A browser API','An in-memory UI tree used for diffing','A CSS engine','A database'],1,'React diffs it to update the real DOM minimally.']]},
sys:{name:'System Design',icon:'◈',desc:'Scale, caching, distributed',q:[
['What does a CDN primarily reduce?',['Disk usage','Latency to users','Database size','Code size'],1,'Content is served from edge nodes close to users.'],
['CAP theorem: during a partition you choose…',['C or A','C and A','Neither','Only P'],0,'Partition tolerance is required, so pick consistency or availability.'],
['Best fit for caching hot reads?',['Redis','Cron','SMTP','FTP'],0,'An in-memory store gives sub-millisecond reads.'],
['Horizontal scaling means…',['Bigger server','More servers','Faster CPU','More RAM'],1,'Add instances behind a load balancer.'],
['What does a load balancer do?',['Encrypts data','Distributes requests','Compiles code','Stores files'],1,'It spreads traffic across healthy backends.'],
['Idempotent HTTP method?',['POST','PUT','PATCH always','CONNECT'],1,'Repeating PUT yields the same state.'],
['What is sharding?',['Splitting data across nodes','Compressing logs','Cloning repos','Caching DNS'],0,'Partitioning a dataset horizontally across databases.'],
['Message queues mainly provide…',['Decoupling & buffering','Styling','Hashing','Routing CSS'],0,'Producers and consumers work at independent rates.']]}}
export const DIFF={easy:{t:25,m:1,l:'Warm up'},medium:{t:20,m:1.5,l:'Default'},hard:{t:15,m:2,l:'Code master'}}
