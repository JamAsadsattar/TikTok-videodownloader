async function download() {
  const url = document.getElementById("url").value;
  const link = document.getElementById("link");

  link.innerText = "Loading...";

  const res = await fetch(`/download?url=${encodeURIComponent(url)}`);
  const data = await res.json();

  if (data.video) {
    link.href = data.video;
    link.innerText = "Download Video";
  } else {
    link.innerText = "Error fetching video";
  }
}
