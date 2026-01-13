let Button = (title, id, image) => {
    let div = document.createElement("div");
    div.className = "button-card";
    div.id = id;

    let divImage = document.createElement("div");
    divImage.className = "button-image";

    let imgIcon = document.createElement("img");
    imgIcon.src = `./assets/icons/${image}`;
    imgIcon.alt = title;

    divImage.appendChild(imgIcon);

    let p = document.createElement("p");
    p.className = "button-text";
    p.textContent = title;

    div.appendChild(divImage);
    div.appendChild(p);

    return div;
};

export { Button };
