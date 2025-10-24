$(document).ready(function(){
    $("button").click(function(){
        let btnId = $(this).attr("id");
        let value = btnId.replace("button_", "");
        let text = $(".Screen").text();

        if (text == "0") text = "";


        if(value == "Iq"){
            $(".Screen").text(eval(text));
            return;
        }
        
        else if(value == "AC"){
            $(".Screen").text("0");
            return;
        }

        $(".Screen").text(text + value);
    });
});