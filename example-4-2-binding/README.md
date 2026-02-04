# CS719 - Data binding

This project contains several more complex Svelte examples related to data binding, along with helpful comments.

Previously, we have seen how parent components can supply data to child components as properties, or _props_ (using the `$props()` rune). In this project, we see how _children_ can supply data back to _parents_ - or even how to enable two-way data transfer - using the `$bindable()` rune along with the `bind` directive.

- In [`SimpleCalculator`](./src/lib/components/SimpleCalculator.svelte), line 14, we can see how we have _bound_ the values of our `a` and `b` variables to the `value` prop of two separate `<input>`s. In doing so, we have said that whenever the value of one of those `<input>`s changes, the associated variable (`a` or `b`) should also change, and vice versa.

  We can see the results by typing in the inputs - this will automatically update the values of our variables, which will in turn calculate the `sum` (a reactive value calculated on line 4 and displayed on line 14).

- In [`SignupForm`](./src/lib/components/SignupForm.svelte), we can see further examples of binding to multiple kinds of inputs and other form elements.

- In [`NumberPad`](./src/lib/components/NumberPad.svelte), we can see how to create a custom component with a bindable prop using the `$bindable()` rune (line 14). This allows parent components to bind to the `value` prop, enabling two-way data flow. When the `NumberPad`'s internal value changes (via button clicks), the bound variable in the parent component automatically updates, and vice versa.
