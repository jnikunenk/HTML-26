const vuosi = 2048;

if (vuosi % 4 === 0 && (vuosi % 100 !== 0 || vuosi % 400 === 0))
{
    console.log(`Vuosi ${vuosi} on karkausvuosi`);
}
else
{
    console.log(`Vuosi ${vuosi} ei ole karkausvuosi`);
}