# Devsorb QA Challenge - FE

Welcome to Devsorb's QA challenge! 🤗

You'll need to complete this exercise using an automation **tool/framework of your choosing** 🫵

Let's say you choose to use something like Cypress or Playwright. You'll need to:

- Configure the tool;
- Write the tests and make sure they work as expected;
- Let us know the steps we need to run them here in a new section of README.

But first we'll let you know what you're going to test and how!

## Run the project 🏃‍➡️

Download the project to your computer and open a terminal inside its root folder.

To install the dependencies, run one of the following commands in the terminal. Remember you need to be inside the project folder.

```bash
# if you prefere yarn
$ yarn install

# if you prefere npm
$ npm i

# if you prefere bun
$ bun i
```

To run the application:


```bash
# run either
$ yarn dev

# or
$ npm run dev

# or
$ bun dev
```

Now you should be able to access http://localhost:5173

You should see something like this:

![Exercise's login page](https://i.postimg.cc/fW7GhqS6/img1.jpg)

If you can't run the project or if there's something wrong, please contact us ASAP 😉

## The Exercise 🧑‍💻

Take a moment to go through the pages manually. In each page you have a description of what you should do.

They're located on the top of the page in an info panel. Like this one:

![Info panel example](https://i.postimg.cc/Hn3v8KQn/img2.png)

But to be clear we'll let you know here as well:

1️⃣ The first page is the login page. You'll need to write an email and password of your choosing. ⚠️ Don't use real data!

2️⃣ After that just check the *Keep me logged in* checkbox and click the Login button.

The app should navigate to the next page. 3️⃣ In there you'll need to assert that the email and password are the ones you entered in the login form.

**Stretch goal 3️⃣²:** Can you use dynamic data to avoid duplicated data in the database (if there was one 😅)? You can either use an existing library or show us your creativity by creating a function that generates random email addresses (you choose).

4️⃣ Click the Next Page button. App should navigate to a page with a form. 5️⃣ Fill the form with random (fake!) data and hit the Save button.

You now should be at the Mindera Recaptcha page. 6️⃣ Drag the images to the empty rectangle by the order it appears on the page: Fuzzy, Gamer, Slime and Dog.

**⚠️ BUT!** The order those images appear on the page is random! If you use the correct order you'll get a Next Page button. If not you get an error.

We have a challenge for you here: 6️⃣² Can you add a step to drag the images in the wrong order and assert the error is there? Kind of a negative test. Then just reload the page, drag them in the correct order and click the Next Page button.

Almost there! 🥳

Last page! This is a product page. We're using an external API so let us know if somthing does not feel ok 👀

In the url of the page there's a randomly generated id.

For instances, in this case: http://localhost:5173/product/13

The id is **13**.

7️⃣ You'll need to:
- Grab that id from the URL;
- Fetch the data from the external API;
- And assert that the data displayed on the page is correct.

You'll find the endpoint you need to use here: https://fakestoreapi.com/docs

You can find this step a little bit vague. We could give you the necessary info instead of sending you to the docs page. But what would be the fun in that? 😇

ANDDDD CONGRATS! 🍾 That was the last step of the exercise! 🎉

The tools you use, the way you organize the code and the design patterns you follow - that's on you 😉

And if you can't do part of the exercise, please don't give up! That **doesn't mean** you won't proceed to the next phase! Just send us what you can do 🙌

Happy Coding! Happy Testing! ❤️

 Run this to run the test cases on cypress
```bash
$ npx cypress open