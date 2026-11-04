const luku1 = 4;
const luku2 = 4;
const luku3 = 4;

if (luku1 > luku2)
{
    if (luku3 > luku1)
    {
        console.log("luku3 on suurin");
    }
    else
    {
        console.log("luku1 on suurin");
    }
}
else if (luku1 < luku2)
{
    if (luku3 > luku2)
    {
        console.log("luku3 on suurin");
    }
    else
    {
        console.log("luku2 on suurin");
    }
}
else // luku1 === luku2
{
    if (luku3 > luku1)
    {
        console.log("luku3 on suurin");
    }
    else
    {
        console.log("luvut ovat yhtä suuret");
    }
}