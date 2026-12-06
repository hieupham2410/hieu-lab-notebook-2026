## Code Review Exercise

### Issue #1: Form Submit and Reset Buttons

The submit and reset buttons are placed outside the form element.
Because of this, the buttons are not connected to the form.
When the user clicks submit, the form does not submit, and when
the user clicks reset, the input fields are not cleared.

To fix this issue, we can move the buttons inside the form element
by placing the closing form tag after the buttons.

Initial code:

```html
</form>
<div
  class="form space-evenly-distributed-row-container form-buttons-container"
>
  <input class="form-button" type="submit" value="submit" />
  <input class="form-button" type="reset" value="reset" />
</div>
```

Updated code:

```html
  <div
    class="space-evenly-distributed-row-container form-buttons-container"
  >
    <input class="form-button" type="submit" value="submit" />
    <input class="form-button" type="reset" value="reset" />
  </div>
</form>
```

### Issue #2: Reloading Cat Facts

The issue occurs when the user clicks the button to load new cat
facts. After the initial cat facts finish loading, the
setAttribute() method replaces the loading-container class with
display-none. When the function runs again, JavaScript cannot
find the loading container, which causes an error and prevents
new cat facts from loading.

To fix this issue, we can use classList.add() to hide the loading
container without removing its original class and
classList.remove() to display it again. We can also use
replaceChildren() to prevent duplicate loading images.

Initial code:

```js
const createLoadingContainer = function () {
  const loadingContainer = document.querySelector(".loading-container");
  const loader = document.createElement("img");
  loader.src = "../../images/loader.gif";
  loader.alt = "loader gif while the data loads";
  loader.width = 60;
  loader.height = 60;
  loadingContainer.append(loader);
};
```

```js
finally {
  const loading = document.querySelector('.loading-container');
  loading.setAttribute('class', 'display-none');
}
```

Updated code:

```js
const createLoadingContainer = function () {
  const loadingContainer = document.querySelector(".loading-container");
  loadingContainer.classList.remove("display-none");
  loadingContainer.replaceChildren();

  const loader = document.createElement("img");
  loader.src = "../../images/loader.gif";
  loader.alt = "loader gif while the data loads";
  loader.width = 60;
  loader.height = 60;
  loadingContainer.append(loader);
};
```

```js
finally {
  const loading = document.querySelector('.loading-container');
  loading.classList.add('display-none');
}
```
