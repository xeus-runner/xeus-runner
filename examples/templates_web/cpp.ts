// :title: Simple example

import { DOMMessageHandler, XeusKernel } from '@xeus-runner/xeus-runner';

const kernel = new XeusKernel({
  type: 'cpp',
  messageHandler: new DOMMessageHandler({ targetElement: 'target', progressElement: 'progress' }),
  // :worker:
});
const code = `
#include <iostream>
float f = 1.23;
std::cout << "Hello from C++! " << f << std::endl;`;
kernel.execute({ code });
