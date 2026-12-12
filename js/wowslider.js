/**
 * WowSlider jQuery Engine — Nabta (نَبْتَة) Edition
 * Provides jQuery.fn.wowSlider for responsive, accessible image transitions,
 * bullet synchronization, prev/next controls, and slide change callbacks.
 */
(function ($) {
  "use strict";

  $.fn.wowSlider = function (options) {
    var settings = $.extend(
      {
        effect: "fade",
        duration: 750,
        delay: 5500,
        autoPlay: true,
        stopOnHover: true,
        startSlide: 0,
        onBeforeStep: null
      },
      options
    );

    return this.each(function () {
      var $container = $(this);
      var $slides = $container.find(".ws_images ul li");
      var $bullets = $container.find(".ws_bullets a");
      var $prevBtn = $container.find(".ws_prev");
      var $nextBtn = $container.find(".ws_next");
      var total = $slides.length;
      var current = settings.startSlide;
      var timer = null;

      if (!total) {
        return;
      }

      function goToSlide(nextIndex) {
        var target = ((nextIndex % total) + total) % total;

        $slides.removeClass("ws_active").attr("aria-hidden", "true");
        $slides.eq(target).addClass("ws_active").attr("aria-hidden", "false");

        $bullets.removeClass("ws_selbull").attr("aria-selected", "false");
        $bullets.eq(target).addClass("ws_selbull").attr("aria-selected", "true");

        current = target;

        if (typeof settings.onBeforeStep === "function") {
          settings.onBeforeStep(current, total, $slides.eq(current));
        }

        $container.trigger("ws:change", [current, total]);
      }

      function nextSlide() {
        goToSlide(current + 1);
      }

      function prevSlide() {
        goToSlide(current - 1);
      }

      function startAutoPlay() {
        if (!settings.autoPlay || total < 2) {
          return;
        }
        stopAutoPlay();
        timer = window.setInterval(nextSlide, settings.delay);
      }

      function stopAutoPlay() {
        if (timer !== null) {
          window.clearInterval(timer);
          timer = null;
        }
      }

      // Bind internal WowSlider controls
      $prevBtn.on("click", function (e) {
        e.preventDefault();
        prevSlide();
        startAutoPlay();
      });

      $nextBtn.on("click", function (e) {
        e.preventDefault();
        nextSlide();
        startAutoPlay();
      });

      $bullets.on("click", function (e) {
        e.preventDefault();
        var idx = $bullets.index(this);
        if (idx >= 0) {
          goToSlide(idx);
          startAutoPlay();
        }
      });

      if (settings.stopOnHover) {
        $container.on("mouseenter", stopAutoPlay).on("mouseleave", startAutoPlay);
      }

      // Expose imperative API for synchronized editorial controls
      $container.data("wowSlider", {
        goTo: function (idx) {
          goToSlide(idx);
          startAutoPlay();
        },
        next: function () {
          nextSlide();
          startAutoPlay();
        },
        prev: function () {
          prevSlide();
          startAutoPlay();
        },
        getCurrent: function () {
          return current;
        },
        getTotal: function () {
          return total;
        }
      });

      // Initialize first slide
      goToSlide(current);
      startAutoPlay();
    });
  };
})(jQuery);
