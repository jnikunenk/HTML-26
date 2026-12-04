function analysoi(teksti, sisaltaa, esiintymat) {
    teksti = teksti.trim();
    console.log("Teksti: " + teksti)

    const pituus = teksti.length;

    const sanat = teksti.split(" ");

    console.log("pituus: " + pituus);
    console.log("sanat: " + sanat.length);

    if (teksti.toLowerCase().includes(sisaltaa.toLowerCase())) {
        console.log("Teksti sisältää hakusanan \"" + sisaltaa + "\"");
    } else {
        console.log("Teksti ei sisällä hakusanaa \"" + sisaltaa + "\"");
    }
    
    console.log(teksti.toLowerCase());
    console.log(teksti.toUpperCase());

    console.log(teksti.substring(0, 20));

    console.log(esiintymat + " sanan esiintymat:", sanat.filter(s => s.toLowerCase() === esiintymat.toLowerCase()));
}

analysoi("Lorem ipsum dolor sit amet consectetur adipiscing elit. Vel class aptent taciti sociosqu ad litora torquent. Suspendisse aliquet nisi sodales consequat magna ante condimentum. Fames primis vulputate ornare sagittis vehicula praesent dui. Cursus mi pretium tellus duis convallis tempus leo. Magnis dis parturient montes nascetur ridiculus mus donec. Ligula congue sollicitudin erat viverra ac tincidunt nam. Ultricies habitant morbi senectus netus suscipit auctor curabitur. Nec metus bibendum egestas iaculis massa nisl malesuada. Odio phasellus non purus est efficitur laoreet mauris. Arcu dignissim velit aliquam imperdiet mollis nullam volutpat. Sit amet consectetur adipiscing elit quisque faucibus ex. Taciti sociosqu ad litora torquent per conubia nostra. Sodales consequat magna ante condimentum neque at luctus. Ornare sagittis vehicula praesent dui felis venenatis ultrices. Tellus duis convallis tempus leo eu aenean sed. Montes nascetur ridiculus mus donec rhoncus eros lobortis. Erat viverra ac tincidunt nam porta elementum a. Senectus netus suscipit auctor curabitur facilisi cubilia curae. Egestas iaculis massa nisl malesuada lacinia integer nunc. Purus est efficitur laoreet mauris pharetra vestibulum fusce. Aliquam imperdiet mollis nullam volutpat porttitor ullamcorper rutrum. Adipiscing elit quisque faucibus ex sapien vitae pellentesque. Litora torquent per conubia nostra inceptos himenaeos orci. Ante condimentum neque at luctus nibh finibus facilisis. Praesent dui felis venenatis ultrices proin libero feugiat. ",
    "un", "sit");