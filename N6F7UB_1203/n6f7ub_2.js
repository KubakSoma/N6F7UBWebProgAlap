$(document).ready(function()
{
    $("#load_data").click(function()
    {
        $("#area").html("");

        $("#area").append("<h2>TOKAJ HEGYALJA EGYETEM</h2>");

        $.getJSON("n6f7ub_orarend1.json", function(data)
        {
            $("area").append("<b>Cím:</b>");
            $("#area").append("&nbsp;" + data.n6f7ub_orarend1.cim["iranyitoszam"]);
            $("#area").append("&nbsp;" + data.n6f7ub_orarend1.cim["varos"]);
            $("#area").append("&nbsp;" + data.n6f7ub_orarend1.cim["utca"] + "<br><br>");

            $("#area").append("<b>Telefonszám:</b><br><ul>");

            for(let i = 0; i < data.n6f7ub_orarend1["telefonszam"].length; i++){
                $("#area").append("<li>" + data.n6f7ub_orarend1["telefonszam"][i].tipus + "&nbsp;" + data.n6f7ub_orarend1["telefonszam"][i].szam + "</li>");
            }

            $("#area").append("</ul><br><b>THE, PTI Órarend 2026 ősz</b><br><br>");

            for(let i = 0; i < data.n6f7ub_orarend1.ora.length; i++){
                $("#area").append("<br>Tárgy:</b>&nbsp;" + data.n6f7ub_orarend1.ora[i].targy + "<br><br>");

                $("#area").append("<b>Időpont:</b><br>&nbsp;Nap:&nbsp;" + data.
                    n6f7ub_orarend1.ora[i].idopont.nap + "<br>&nbsp;Tól:&nbsp;" + data.
                    n6f7ub_orarend1.ora[i].idopont.tol + "<br>&nbsp;Ig:&nbsp;" + data.
                    n6f7ub_orarend1.ora[i].idopont.ig + "<br<br>");

                $("#area").append("<b>Helyszín:<b>&nbsp;" + data.n6f7ub_orarend1.ora[i].helyszin + "<br><br>");

                $("#area").append("<b>Oktató:</b>&nbsp;" + data.n6f7ub_orarend1.ora[i].oktato + "<br><br>");

                $("#area").append("<b>Szak:</b>&nbsp;" + data.n6f7ub_orarend1.ora[i].szak + "<br><br>");

                $("#area").append("<b>Típus:</b>&nbsp;" + data.n6f7ub_orarend1.ora[i].tipus + "<br><br>");

                $("#area").append("<hr>");
            }
        });
    });
});