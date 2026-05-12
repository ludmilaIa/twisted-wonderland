(function () {
  var dataElement = document.getElementById("song-data");
  var listElement = document.querySelector("[data-song-list]");

  if (!dataElement || !listElement) return;

  function appendText(parent, text) {
    parent.appendChild(document.createTextNode(text));
  }

  function buildButton(text, className) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = className;
    appendText(button, text);
    return button;
  }

  function buildFront(song) {
    var front = document.createElement("div");
    front.className = "song-card-face song-card-front";

    var content = document.createElement("div");

    var eyebrow = document.createElement("p");
    eyebrow.className = "song-eyebrow";
    appendText(eyebrow, song.type || "Song");
    content.appendChild(eyebrow);

    var title = document.createElement("h3");
    title.className = "song-title";
    appendText(title, song.title);
    content.appendChild(title);

    var singers = document.createElement("p");
    singers.className = "song-singers";
    appendText(singers, "Singer" + (song.singers && song.singers.length > 1 ? "s" : "") + ": ");
    appendText(singers, (song.singers || []).join(", "));
    content.appendChild(singers);

    front.appendChild(content);

    var actions = document.createElement("div");
    actions.className = "song-actions";

    var youtube = document.createElement("a");
    youtube.className = "btn btn-primary";
    youtube.href = song.youtubeUrl;
    youtube.target = "_blank";
    youtube.rel = "noopener noreferrer";
    appendText(youtube, "YouTube");
    actions.appendChild(youtube);

    actions.appendChild(buildButton("Watch video", "btn btn-ghost song-flip-button"));
    front.appendChild(actions);

    return front;
  }

  function buildBack(song) {
    var back = document.createElement("div");
    back.className = "song-card-face song-card-back";

    var video = document.createElement("video");
    video.className = "song-video";
    video.controls = true;
    video.preload = "metadata";
    video.src = song.video;
    video.setAttribute("aria-label", song.title + " video");
    back.appendChild(video);

    var actions = document.createElement("div");
    actions.className = "song-actions";
    actions.appendChild(buildButton("Back to details", "btn btn-ghost song-flip-button"));
    back.appendChild(actions);

    return back;
  }

  function buildCard(song) {
    var card = document.createElement("article");
    card.className = "song-card";

    var inner = document.createElement("div");
    inner.className = "song-card-inner";
    inner.appendChild(buildFront(song));
    inner.appendChild(buildBack(song));
    card.appendChild(inner);

    card.querySelectorAll(".song-flip-button").forEach(function (button) {
      button.addEventListener("click", function () {
        card.classList.toggle("is-flipped");
      });
    });

    return card;
  }

  try {
    var songs = JSON.parse(dataElement.textContent);
    songs.forEach(function (song) {
      listElement.appendChild(buildCard(song));
    });
  } catch (error) {
    listElement.textContent = "Song data could not be loaded.";
    console.error(error);
  }
})();
