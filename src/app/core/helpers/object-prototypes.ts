interface Object{
  isEmpty(): boolean;
}


Object.prototype.isEmpty = function() {
  for (const key in this) {
      if (this.hasOwnProperty(key)) {
          return false;
      }
  }
  return true;
};
