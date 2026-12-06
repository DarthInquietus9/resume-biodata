$(document).ready(function () {
  // 1. Set current year in footer & today's date on Bio-Data page
  const now = new Date();
  $("#year").text(now.getFullYear());
  $("#current-date").text(
    now.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    })
  );

  // 2. Persistent Dark/Light Mode Toggle across multiple pages
  if (localStorage.getItem("theme") === "dark") {
    $("body").addClass("dark-mode");
    $("#theme-toggle").text("Light Mode");
  }

  $("#theme-toggle").on("click", function () {
    $("body").toggleClass("dark-mode");
    const isDark = $("body").hasClass("dark-mode");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    $(this).text(isDark ? "Light Mode" : "Dark Mode");
  });

  // 3. Print / Save as PDF Button
  $("#print-btn").on("click", function () {
    window.print();
  });

  // 4. Copy Email to Clipboard with Visual Feedback
  $("#copy-email").on("click", function () {
    const email = $("#email-link").text().trim();
    navigator.clipboard.writeText(email).then(() => {
      const $btn = $(this);
      $btn.text("Copied!");
      setTimeout(() => $btn.text("Copy"), 1800);
    });
  });

  // 5. jQuery Interactive Skill Category Filter (Resume Page)
  $(".filter-btn").on("click", function () {
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");

    const category = $(this).data("filter");

    if (category === "all") {
      $("#skills-container .tag").fadeIn(200);
    } else {
      $("#skills-container .tag").each(function () {
        if ($(this).data("cat") === category) {
          $(this).fadeIn(200);
        } else {
          $(this).fadeOut(150);
        }
      });
    }
  });
});