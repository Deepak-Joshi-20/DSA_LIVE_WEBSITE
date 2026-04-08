/**
 * ============================================================
 *  DSA ENGINE — Training Program Enrollment System
 *  All data structures implemented from scratch in JavaScript
 *  (Same logic as Java — translated 1:1 for the browser)
 * ============================================================
 *
 *  STRUCTURES USED:
 *  1. Singly Linked List  → Student Registry
 *  2. Stack (LIFO)        → Undo Enrollment
 *  3. Merge Sort          → Leaderboard Ranking
 *  4. Bubble Sort         → Simple Sort Demo
 *  5. Recursive Search    → Search by ID
 *  6. Binary Search       → Fast ID Lookup (sorted array)
 *  7. Recursion           → Score accumulation, traversal
 */

// ════════════════════════════════════════════════════════════
//  1. STUDENT CLASS  (like Java POJO)
// ════════════════════════════════════════════════════════════
class Student {
  constructor(id, name, email, program, batch) {
    this.id       = id;
    this.name     = name;
    this.email    = email;
    this.program  = program;
    this.batch    = batch;
    this.progress = Math.floor(Math.random() * 80) + 10; // demo progress
    this.enrolled = new Date().toISOString().split('T')[0];
    this.score    = Math.floor(Math.random() * 500) + 200;
    this.streak   = Math.floor(Math.random() * 20) + 1;
  }
}

// ════════════════════════════════════════════════════════════
//  2. NODE CLASS  (Linked List node — like Java Node<Student>)
// ════════════════════════════════════════════════════════════
class Node {
  constructor(student) {
    this.data = student; // Student object
    this.next = null;    // pointer to next Node
  }
}

// ════════════════════════════════════════════════════════════
//  3. SINGLY LINKED LIST  — Student Registry
//     enroll()   → insert at tail  O(n)
//     remove()   → delete by id    O(n)
//     toArray()  → for sorting     O(n)
//     size()     → cached counter  O(1)
// ════════════════════════════════════════════════════════════
class EnrollmentLinkedList {
  constructor() {
    this.head = null;
    this._size = 0;
  }

  // Insert student at tail — O(n)
  enroll(student) {
    const newNode = new Node(student);
    if (this.head === null) {
      this.head = newNode;
    } else {
      let cur = this.head;
      while (cur.next !== null) cur = cur.next;
      cur.next = newNode;
    }
    this._size++;
    DSALogger.log('LinkedList', `enroll()  →  inserted "${student.name}" at tail  |  size = ${this._size}`);
  }

  // Remove by student ID — O(n)
  remove(id) {
    if (this.head === null) return false;
    if (this.head.data.id === id) {
      const name = this.head.data.name;
      this.head = this.head.next;
      this._size--;
      DSALogger.log('LinkedList', `remove()  →  deleted head node ID=${id} "${name}"  |  size = ${this._size}`);
      return true;
    }
    let prev = this.head;
    while (prev.next !== null && prev.next.data.id !== id) prev = prev.next;
    if (prev.next === null) return false;
    const name = prev.next.data.name;
    prev.next = prev.next.next;
    this._size--;
    DSALogger.log('LinkedList', `remove()  →  deleted node ID=${id} "${name}"  |  size = ${this._size}`);
    return true;
  }

  // Convert linked list to JS array — O(n)
  toArray() {
    const arr = [];
    let cur = this.head;
    while (cur !== null) { arr.push(cur.data); cur = cur.next; }
    return arr;
  }

  // Find student by id (iterative version for display)
  findById(id) {
    let cur = this.head;
    while (cur !== null) {
      if (cur.data.id === id) return cur.data;
      cur = cur.next;
    }
    return null;
  }

  size() { return this._size; }
  isEmpty() { return this._size === 0; }
}

// ════════════════════════════════════════════════════════════
//  4. STACK (LIFO)  — Undo Enrollment History
//     push()   → O(1)
//     pop()    → O(1)
//     peek()   → O(1)
// ════════════════════════════════════════════════════════════
class EnrollmentStack {
  constructor() {
    this._items = []; // internal JS array as stack storage
  }

  push(student) {
    this._items.push(student);
    DSALogger.log('Stack', `push()  →  "${student.name}" pushed  |  stack size = ${this._items.length}`);
  }

  pop() {
    if (this.isEmpty()) {
      DSALogger.log('Stack', `pop()  →  Stack is EMPTY — nothing to undo`);
      return null;
    }
    const s = this._items.pop();
    DSALogger.log('Stack', `pop()  →  "${s.name}" popped (UNDO)  |  stack size = ${this._items.length}`);
    return s;
  }

  peek() {
    return this.isEmpty() ? null : this._items[this._items.length - 1];
  }

  size()    { return this._items.length; }
  isEmpty() { return this._items.length === 0; }
  getAll()  { return [...this._items].reverse(); }
}

// ════════════════════════════════════════════════════════════
//  5. SORTING ENGINE
//     mergeSort()   → O(n log n)  — for Leaderboard
//     bubbleSort()  → O(n²)       — demo / small arrays
// ════════════════════════════════════════════════════════════
class SortingEngine {

  // ── Merge Sort (Divide & Conquer) ──────────────────────────
  static mergeSort(arr, l, r) {
    if (l >= r) return;
    const m = Math.floor((l + r) / 2);
    SortingEngine.mergeSort(arr, l, m);
    SortingEngine.mergeSort(arr, m + 1, r);
    SortingEngine._merge(arr, l, m, r);
  }

  static _merge(arr, l, m, r) {
    const L = arr.slice(l, m + 1);
    const R = arr.slice(m + 1, r + 1);
    let i = 0, j = 0, k = l;
    // descending by score (highest first → leaderboard)
    while (i < L.length && j < R.length) {
      if (L[i].score >= R[j].score) arr[k++] = L[i++];
      else arr[k++] = R[j++];
    }
    while (i < L.length) arr[k++] = L[i++];
    while (j < R.length) arr[k++] = R[j++];
  }

  // ── Bubble Sort ─────────────────────────────────────────────
  static bubbleSort(arr) {
    const n = arr.length;
    let swaps = 0;
    for (let i = 0; i < n - 1; i++) {
      let swapped = false;
      for (let j = 0; j < n - i - 1; j++) {
        if (arr[j].score < arr[j + 1].score) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          swapped = true; swaps++;
        }
      }
      if (!swapped) break; // early exit
    }
    DSALogger.log('BubbleSort', `bubbleSort()  →  sorted ${arr.length} students  |  swaps = ${swaps}  |  O(n²)`);
    return arr;
  }

  // Sort and log for Merge Sort
  static sortLeaderboard(arr) {
    const copy = [...arr];
    SortingEngine.mergeSort(copy, 0, copy.length - 1);
    DSALogger.log('MergeSort', `mergeSort()  →  sorted ${copy.length} students by score (desc)  |  O(n log n)`);
    return copy;
  }
}

// ════════════════════════════════════════════════════════════
//  6. SEARCH ENGINE
//     recursiveSearch()  → O(n)       — linked list traversal
//     binarySearch()     → O(log n)   — sorted array
// ════════════════════════════════════════════════════════════
class SearchEngine {

  // ── Recursive Search (traverses Linked List node by node) ──
  static recursiveSearch(node, id, depth = 0) {
    if (node === null) {
      DSALogger.log('RecursiveSearch', `Base case hit at depth ${depth} → ID ${id} NOT FOUND`);
      return null;
    }
    DSALogger.log('RecursiveSearch', `Depth ${depth}  →  checking node ID=${node.data.id} "${node.data.name}"`);
    if (node.data.id === id) {
      DSALogger.log('RecursiveSearch', `✅ FOUND at depth ${depth}  →  "${node.data.name}"`);
      return node.data;
    }
    return SearchEngine.recursiveSearch(node.next, id, depth + 1); // recursive call
  }

  // ── Binary Search (requires sorted-by-id array) ─────────────
  static binarySearch(arr, targetId) {
    let low = 0, high = arr.length - 1, steps = 0;
    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      steps++;
      DSALogger.log('BinarySearch', `Step ${steps}  →  low=${low} mid=${mid} high=${high}  |  arr[mid].id=${arr[mid].id}`);
      if (arr[mid].id === targetId) {
        DSALogger.log('BinarySearch', `✅ FOUND at index ${mid} in ${steps} steps  |  O(log n)`);
        return { index: mid, student: arr[mid], steps };
      } else if (arr[mid].id < targetId) {
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }
    DSALogger.log('BinarySearch', `❌ NOT FOUND in ${steps} steps`);
    return { index: -1, student: null, steps };
  }

  // ── Recursive score accumulation ─────────────────────────────
  static recursiveTotalScore(scores, idx = 0) {
    if (idx === scores.length) return 0; // base case
    return scores[idx] + SearchEngine.recursiveTotalScore(scores, idx + 1);
  }
}

// ════════════════════════════════════════════════════════════
//  7. DSA LOGGER  — shows real-time DSA operation logs
//     (This is what makes it visual for the teacher!)
// ════════════════════════════════════════════════════════════
class DSALogger {
  static logs = [];
  static listeners = [];

  static log(structure, message) {
    const entry = {
      id: Date.now() + Math.random(),
      structure,
      message,
      time: new Date().toLocaleTimeString()
    };
    DSALogger.logs.unshift(entry); // latest first
    if (DSALogger.logs.length > 80) DSALogger.logs.pop();
    DSALogger.listeners.forEach(fn => fn(entry));
  }

  static onLog(fn) { DSALogger.listeners.push(fn); }
  static getLogs() { return DSALogger.logs; }
  static clear()   { DSALogger.logs = []; }
}

// ════════════════════════════════════════════════════════════
//  8. MAIN ENROLLMENT SYSTEM  — wires everything together
// ════════════════════════════════════════════════════════════
class EnrollmentSystem {
  constructor() {
    this.list    = new EnrollmentLinkedList();
    this.stack   = new EnrollmentStack();
    this.nextId  = 1001;
    this._seed();
  }

  _seed() {
    // Pre-load some students so dashboard isn't empty
    const demo = [
      ['Rahul Kumar',  'rahul@demo.com',  'DSA Intermediate', 'Batch 6'],
      ['Priya Sharma', 'priya@demo.com',  'DSA Foundations',  'Batch 6'],
      ['Arjun Verma',  'arjun@demo.com',  'Competitive Pro',  'Batch 6'],
      ['Sneha Patel',  'sneha@demo.com',  'DSA Intermediate', 'Batch 6'],
      ['Rohit Singh',  'rohit@demo.com',  'DSA Foundations',  'Batch 7'],
    ];
    demo.forEach(([name, email, prog, batch]) => {
      const s = new Student(this.nextId++, name, email, prog, batch);
      this.list.enroll(s);
      this.stack.push(s);
    });
    DSALogger.log('System', '🚀 EnrollmentSystem initialized with 5 demo students');
  }

  // Enroll a new student → LinkedList + Stack
  enroll(name, email, program, batch) {
    const s = new Student(this.nextId++, name, email, program, batch);
    this.list.enroll(s);   // LinkedList: insert at tail
    this.stack.push(s);    // Stack: push for undo history
    return s;
  }

  // Undo last enrollment → Stack pop → LinkedList remove
  undo() {
    const s = this.stack.pop(); // LIFO
    if (s) {
      this.list.remove(s.id);
      return s;
    }
    return null;
  }

  // Get leaderboard → Merge Sort
  getLeaderboard() {
    const arr = this.list.toArray();
    return SortingEngine.sortLeaderboard(arr);
  }

  // Recursive search through linked list
  searchById(id) {
    DSALogger.log('RecursiveSearch', `searchById(${id}) started on Linked List of size ${this.list.size()}`);
    return SearchEngine.recursiveSearch(this.list.head, id);
  }

  // Binary search (sort by id first)
  binarySearchById(id) {
    const sorted = this.list.toArray().sort((a, b) => a.id - b.id);
    DSALogger.log('BinarySearch', `binarySearch(${id}) on sorted array of ${sorted.length} students`);
    return SearchEngine.binarySearch(sorted, id);
  }

  // Bubble sort demo
  getBubbleSorted() {
    const arr = this.list.toArray();
    return SortingEngine.bubbleSort([...arr]);
  }

  getAllStudents() { return this.list.toArray(); }
  getStackHistory() { return this.stack.getAll(); }
  size() { return this.list.size(); }
}

// ── GLOBAL INSTANCE ───────────────────────────────────────────
const EMS = new EnrollmentSystem();

// ── SESSION / AUTH (simple, teacher-demo-friendly) ────────────
const SESSION_KEY = 'dsa_live_session';
function getSession()   { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null'); }
function setSession(u)  { localStorage.setItem(SESSION_KEY, JSON.stringify(u)); }
function clearSession() { localStorage.removeItem(SESSION_KEY); }

function requireAuth(role) {
  const s = getSession();
  if (!s) { window.location.href = '../pages/login.html'; return null; }
  if (role && s.role !== role) { window.location.href = '../pages/login.html'; return null; }
  return s;
}
function logout() { clearSession(); window.location.href = '../pages/login.html'; }
