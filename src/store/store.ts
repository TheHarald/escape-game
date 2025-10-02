import { makeAutoObservable } from "mobx";

class AppStore {
  counter = 0;

  constructor() {
    makeAutoObservable(this);
  }

  public increment() {
    this.counter += 1;
  }
}

export const store = new AppStore();
