"use strict";
class Stack {
    items = [];
    push(item) {
        this.items.push(item);
    }
    pop() {
        return this.items.pop();
    }
    size() {
        return this.items.length;
    }
}
class HanoiTower {
    sourceName;
    targetName;
    auxName;
    source = new Stack();
    target = new Stack();
    aux = new Stack();
    constructor(sourceName = 'First', targetName = 'Second', auxName = 'Third') {
        this.sourceName = sourceName;
        this.targetName = targetName;
        this.auxName = auxName;
    }
    addDisks(disks) {
        disks.forEach(d => this.source.push(d));
    }
    solve() {
        this.move(this.source.size(), this.source, this.target, this.aux);
    }
    move(n, src, dest, aux) {
        if (n > 0) {
            this.move(n - 1, src, aux, dest);
            const disk = src.pop();
            dest.push(disk);
            console.log(`Переместить диск ${disk} с ${this.getName(src)} на ${this.getName(dest)}`);
            this.move(n - 1, aux, dest, src);
        }
    }
    getName(stack) {
        if (stack === this.source)
            return this.sourceName;
        if (stack === this.target)
            return this.targetName;
        return this.auxName;
    }
}
const hanoiNumber = new HanoiTower();
hanoiNumber.addDisks([3, 2, 1]);
hanoiNumber.solve();
const hanoiString = new HanoiTower('A', 'C', 'B');
hanoiString.addDisks(["C", "B", "A"]);
hanoiString.solve();
