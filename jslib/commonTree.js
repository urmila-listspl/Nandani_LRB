var commonTree=null;
var baseurl=document.URL;
var treeFileName="";
var filePath="";
var xmlTreeDoc = new ActiveXObject("Microsoft.XMLDOM"); 
//var treeValueStr="FAN";
//var treeQuery="bom";

var treeFile="";
var tree
function loadTree()
{
//alert("11111");
	var tree_args = window.dialogArguments;
	var fileName = tree_args.fileName;
	var treeValueStr = tree_args.treeValueStr;
	var treeQuery	 = tree_args.treeQuery	;

	treeFile = baseurl.substring(0,baseurl.indexOf("ERP")+3)+"/config/TREE/"+fileName;
	filePath=baseurl.substring(0,baseurl.indexOf("ERP")+3)+"/config/tempxml/";
	commonTree=new dhtmlXTreeObject("commonTree","100%","100%",0);
	commonTree.setImagePath("../images/");
	xmlTreeDoc.async="false"; 
	xmlTreeDoc.onreadystatechange=verifyTree; 
	xmlTreeDoc.load(treeFile); 
	var xmltreeObj=xmlTreeDoc.documentElement;
//alert(treeValueStr+"11111"+treeQuery+"-----"+treeFile);
	executeQuery(treeValueStr,treeQuery,"nill","jsplib//loadData.jsp","t");
	document.getElementById('return').focus();
}


function verifyTree() 
{ 
	// 0 Object is not initialized 
	// 1 Loading object is loading data 
	// 2 Loaded object has loaded data 
	// 3 Data from object can be worked with 
	// 4 Object completely initialized 
	if (xmlTreeDoc.readyState != 4) 
	{ 
		return false; 
	} 
}

function execute(res)
{
//alert(res+"------");
	xmlFileName=res.split("#");
	treeFileName=filePath+xmlFileName[1];
	commonTree.loadXML(treeFileName);
}

function ReturnToBack()
{
	var retobj = new Object();
	retobj.retstr = null;
	window.returnValue = retobj;
	window.close();
}

