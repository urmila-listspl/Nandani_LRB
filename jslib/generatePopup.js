function generatePopup(item,msg)
{
	val_txt = msg.split('#');
   	var txtarray = new Array();
   	var valarray = new Array();
   	var cdnm;
	var item_id = document.getElementById(item);
        for(i=0;i<item_id.length;i++)
        {
            item_id.remove(0);
        }
   	for(l=0;l<val_txt.length; l++)
   	{
   		cdnm = val_txt[l].split('~');
   		txtarray[l] = cdnm[0];
   		valarray[l] = cdnm[1];
alert(cdnm[0]+"==="+cdnm[1]);   		
   	}
	
	for(m=1;m<txtarray.length;m++)
	{
		var opt = document.createElement('option');
		opt.text = txtarray[m];
		opt.value = valarray[m];
		item_id.add(opt); 
	}
}

function showalert(id)
{
	var xmlFile = "js/alerts.xml";
	var text="";

	xmlDoc.async="false"; 
	xmlDoc.onreadystatechange=verify; 
	xmlDoc.load(xmlFile); 
	xmlObj=xmlDoc.documentElement; 
	text = xmlObj.childNodes(id).firstChild.text;
	return text;
	
//	alert(xmlObj.childNodes(0).getAttribute("id")+"=="+xmlObj.childNodes(0).firstChild.text);
	
}

function verify() 
{ 
	// 0 Object is not initialized 
	// 1 Loading object is loading data 
	// 2 Loaded object has loaded data 
	// 3 Data from object can be worked with 
	// 4 Object completely initialized 
	if (xmlDoc.readyState != 4) 
	{ 
		return false; 
	} 
}
