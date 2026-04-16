class ArrayIterator {
  private index: number = 0;
  position: any;
  constructor(private arr: any[]) {}

  next() {
    if (this.index < this.arr.length) {
      const value = this.arr[this.index];
      this.index++;
      return { value, done: false };
    }
    return { value: undefined, done: true };
  }
}

export default ArrayIterator;
