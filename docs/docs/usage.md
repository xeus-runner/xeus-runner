# Usage

Regardless of whether you are running `xeus-runner` in a browser or via Node.js, there is a two-step
process to follow to create and run code in a kernel.

## Create a kernel

Create a [`XeusKernel`](./api/classes/XeusKernel.md) by passing
[`XeusKernelOptions`](./api/interfaces/XeusKernelOptions) to the
[`XeusKernel` constructor](./api/classes/XeusKernel.md#constructor)

```ts
const kernel = new XeusKernel({
  type: 'python',
  packages: ['matplotlib'],
  worker: true
});
```

These options are:

- `type`: the type of kernel which is quite permissive so `'python'`, `'Python'`, `'xeus-python'` and `'xpython'` will all give Python. For the conversion of a string `type` to a [`KernelType`](./api/interfaces/KernelType) see [`createKernelType`](./api/functions/createKernelType).
- `packages`: optional array of string packages to install, which can include version limits such as `['matplotlib<3.11']`.
- `worker`: `true` to run in a worker thread, `false` to run in the main thread.

Often you will also pass a `messageHandler` to control how messages received from the kernel are
handled, the default is [`TextMessageHandler`](./api/classes/TextMessageHandler) but you may prefer
a [`TerminalMessageHandler`](./api/classes/TerminalMessageHandler) if running in Node.js or [`DOMMessageHandler`](./api/classes/DOMMessageHandler) if running in a browser.

## Execute code in the kernel

Use

```ts
kernel.execute({ code: 'print("Hello!")' });
```

to execute a `code` string in the kernel. This is an `async` function which you should `await` if
you are using the default [`TextMessageHandler`](./api/classes/TextMessageHandler) as follows:

```ts
const { stdout, stderr } = await kernel.execute({ code: 'print("Hello!")' });
```

Here `stdout` and `stderr` are optional strings that contain whatever text is written by the kernel
to stdout and stderr.

If you are using a different `messageHandler` such as
[`DOMMessageHandler`](./api/classes/DOMMessageHandler) or
[`TerminalMessageHandler`](./api/classes/TerminalMessageHandler) then that will handle the messages
returned from the kernel and the `execute` call will return an empty object. Here it is not
necessary to `await` each `execute` call as they will run sequentially one at a time (with a few
exceptions which will be covered later).

## What next

Now that we understand the basics of creating a kernel and running code in it, the next section will
show simple tutorials for each of the ways that `xeus-runner` can be installed and run.
