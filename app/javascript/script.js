let title = "javascriptが使えました";
alert(title);

document.addEventListener("turbo:load", () => {
  $('.jquery').on('click', function () {
    $(this).css('color', 'red');
  });
});