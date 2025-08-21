function playEpisode(fileId, btn) {
    const player = document.getElementById("videoPlayer");
    const download = document.getElementById("downloadLink");

    const previewLink = `https://drive.google.com/file/d/${fileId}/preview`;
    const downloadLink = `https://drive.google.com/uc?export=download&id=${fileId}`;

    player.src = previewLink;

    download.href = downloadLink;

    document.querySelectorAll(".episodes button").forEach(b => b.classList.remove("active"));
    if (btn) btn.classList.add("active");
}

document.addEventListener("DOMContentLoaded", () => {
    const firstBtn = document.querySelector(".episodes button");
    if (firstBtn) firstBtn.classList.add("active");
});
