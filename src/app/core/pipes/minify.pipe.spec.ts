import { MinifyPipe } from "./minify.pipe";

describe('MinifyPipe', () => {
  it('should minify a long text to an exact given length' , () => {
    let minifyPipe = new MinifyPipe();

    expect(minifyPipe.transform('Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.', 11)).toEqual('Lorem ipsum ...')
  })
})

