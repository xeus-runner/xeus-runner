import LiveExample from '@site/src/components/LiveExample';

# LFortran

Run an LFortran kernel in the browser to approximate pi and compute factorials, and show the output in the `target` element.

<LiveExample name="lfortran">

```html live
<!DOCTYPE html>
<html>
<body>
  <span id="progress"></span>
  <div id="target"></div>
  <script type="module">
    import { DOMMessageHandler, XeusKernel }
      from 'https://cdn.jsdelivr.net/npm/@xeus-runner/xeus-runner@VERSION/dist_web/xeus-runner.js';

    const kernel = new XeusKernel({
      type: 'lfortran',
      messageHandler: new DOMMessageHandler({ targetElement: 'target', progressElement: 'progress' }),
      worker: true
    });
    let code = `
use iso_fortran_env, only: compiler_version
print *, compiler_version()`;
    kernel.execute({ code });

    code = `
integer :: i
real(8) :: total
total = 0
do i = 0, 100000
  total = total + (-1.0d0)**i / (2*i + 1)
end do
print '(A, F10.6)', "Leibniz series for pi: ", 4 * total`;
    kernel.execute({ code });

    code = `
integer function factorial(n) result(r)
  integer, intent(in) :: n
  integer :: k
  r = 1
  do k = 2, n
    r = r * k
  end do
end function`;
    kernel.execute({ code });

    code = `
integer :: j
do j = 1, 10
  print '(I2, A, I8)', j, "! = ", factorial(j)
end do`;
    kernel.execute({ code });
  </script>
</body>
</html>
```

</LiveExample>
