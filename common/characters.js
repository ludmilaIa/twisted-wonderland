(function () {
  var dataElement = document.getElementById("character-data");
  var listElement = document.querySelector("[data-character-list]");

  if (!dataElement || !listElement) return;

  function appendText(parent, text) {
    parent.appendChild(document.createTextNode(text));
  }

  function buildImage(image, index, characterName) {
    var imageData = typeof image === "string" ? { src: image } : image;
    var img = document.createElement("img");
    img.className = "character-carousel-slide" + (index === 0 ? " is-active" : "");
    img.src = imageData.src;
    img.alt = imageData.alt || characterName + " image " + (index + 1);
    img.setAttribute("aria-hidden", index === 0 ? "false" : "true");
    img.loading = "lazy";
    img.decoding = "async";
    return img;
  }

  function buildDot(image, index, characterName) {
    var imageData = typeof image === "string" ? {} : image;
    var dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot" + (index === 0 ? " is-active" : "");
    dot.dataset.carouselDot = String(index);
    dot.setAttribute("aria-label", imageData.label || "Show " + characterName + " image " + (index + 1));
    if (index === 0) dot.setAttribute("aria-current", "true");
    return dot;
  }

  function initializeCarousel(carousel) {
    var slides = carousel.querySelectorAll(".character-carousel-slide");
    var dots = carousel.querySelectorAll("[data-carousel-dot]");
    var prevBtn = carousel.querySelector("[data-carousel-prev]");
    var nextBtn = carousel.querySelector("[data-carousel-next]");
    var activeIndex = 0;

    if (!slides.length) return;

    function showSlide(index) {
      activeIndex = (index + slides.length) % slides.length;

      slides.forEach(function (slide, slideIndex) {
        var isActive = slideIndex === activeIndex;
        slide.classList.toggle("is-active", isActive);
        slide.setAttribute("aria-hidden", isActive ? "false" : "true");
      });

      dots.forEach(function (dot, dotIndex) {
        var isActive = dotIndex === activeIndex;
        dot.classList.toggle("is-active", isActive);
        if (isActive) {
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        showSlide(activeIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        showSlide(activeIndex + 1);
      });
    }

    dots.forEach(function (dot) {
      dot.addEventListener("click", function () {
        showSlide(Number(dot.dataset.carouselDot));
      });
    });
  }

  function buildCarousel(character) {
    var carousel = document.createElement("div");
    carousel.className = "character-card-media character-carousel";
    carousel.dataset.carousel = "";

    var track = document.createElement("div");
    track.className = "character-carousel-track";
    character.images.forEach(function (image, index) {
      track.appendChild(buildImage(image, index, character.name));
    });
    carousel.appendChild(track);

    var prev = document.createElement("button");
    prev.type = "button";
    prev.className = "carousel-control carousel-control-prev";
    prev.dataset.carouselPrev = "";
    prev.setAttribute("aria-label", "Previous " + character.name + " image");
    appendText(prev, "‹");
    carousel.appendChild(prev);

    var next = document.createElement("button");
    next.type = "button";
    next.className = "carousel-control carousel-control-next";
    next.dataset.carouselNext = "";
    next.setAttribute("aria-label", "Next " + character.name + " image");
    appendText(next, "›");
    carousel.appendChild(next);

    var dots = document.createElement("div");
    dots.className = "carousel-dots";
    dots.setAttribute("aria-label", character.name + " image slides");
    character.images.forEach(function (image, index) {
      dots.appendChild(buildDot(image, index, character.name));
    });
    carousel.appendChild(dots);

    return carousel;
  }

  function buildContent(character) {
    var content = document.createElement("div");
    content.className = "character-card-content";

    var role = document.createElement("p");
    role.className = "character-role";
    appendText(role, character.role);
    content.appendChild(role);

    var name = document.createElement("h3");
    name.className = "character-name";
    appendText(name, character.name);
    content.appendChild(name);

    character.paragraphs.forEach(function (paragraphText) {
      var paragraph = document.createElement("p");
      appendText(paragraph, paragraphText);
      content.appendChild(paragraph);
    });

    if (character.uniqueMagic) {
      var uniqueMagic = document.createElement("p");
      uniqueMagic.className = "unique-magic";

      var uniqueLabel = document.createElement("strong");
      appendText(uniqueLabel, "Unique Magic:");
      uniqueMagic.appendChild(uniqueLabel);
      appendText(uniqueMagic, " ");

      if (character.uniqueMagic.name) {
        var magicName = document.createElement("em");
        appendText(magicName, character.uniqueMagic.name);
        uniqueMagic.appendChild(magicName);
        appendText(uniqueMagic, " ");
      }

      appendText(uniqueMagic, character.uniqueMagic.text || "");
      content.appendChild(uniqueMagic);
    }

    if (character.overblotSong) {
      var overblot = document.createElement("p");
      overblot.className = "overblot-song";

      var overblotLabel = document.createElement("strong");
      appendText(overblotLabel, "Overblot Song:");
      overblot.appendChild(overblotLabel);
      appendText(overblot, " ");

      var songName = document.createElement("em");
      appendText(songName, character.overblotSong);
      overblot.appendChild(songName);
      content.appendChild(overblot);
    }

    return content;
  }

  function buildCard(character) {
    var card = document.createElement("article");
    card.className = "character-card";
    card.appendChild(buildCarousel(character));
    card.appendChild(buildContent(character));
    return card;
  }

  try {
    var characters = JSON.parse(dataElement.textContent);
    characters.forEach(function (character) {
      var card = buildCard(character);
      listElement.appendChild(card);
      initializeCarousel(card.querySelector("[data-carousel]"));
    });
  } catch (error) {
    listElement.textContent = "Character data could not be loaded.";
    console.error(error);
  }
})();
