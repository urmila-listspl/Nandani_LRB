var mygrid=null;
var data="";
var rows =0;
var col =0;
var sel_id=0;
var baseurl=document.URL;
var retstr = null;
var valstr = "";
var divWidth="";

function aa()
{
	var lov = window.dialogArguments;
	//alert(lov);
	document.getElementById("ok").focus();
	if(lov == null)
	{
		CloseWindow();
	}
	else
	{
		var filePath = lov.filePath;
		var fileName = lov.fileName;
		var lov_heading = lov.colhead;
		var lov_width = lov.colwidth;
		var lovheightwidth=lov.lovheightwidth;
		var lov_align = lov.colalign;
		var lov_find = lov.find;
		var lovquery = lov.qry;
		var lov_type = "";
		var lov_sort=lov.colsort;
		var okLabel=lov.okLabel ;
		var cancelLabel=lov.cancelLabel ;
		var findLabel=lov.findLabel;
		alt_bean=lov.alt_bean;
		dictLabelArray = lov.dictLabelArray;
		localeName=lov.localeName;
		var type = lov_width.split(",");
		var wd=0;
		var lw=lov_width.split(",");
		var toolTip;
		lov_sort="";
		//alert("Lw:-"+lw);
		for(var i=0;i<type.length;i++)
		{
			lov_type = lov_type + ",ro"; 
			lov_sort = lov_sort + ",str";
			toolTip = toolTip +",false";
			valstr=valstr+" !!!!";
			wd=wd+lw[i]*1;
		}
		wd = wd + 20;
		//alert(wd);
		document.getElementById("gridbox").style.width=wd+"px";
		if(!isBlank(lovheightwidth))
		{
			//alert(lovHeightWidth[1]);
			lovHeightWidth=lovheightwidth.split(",");
			var lovHeight=Number(lovHeightWidth[0])-100;
			var lovWidth=Number(lovHeightWidth[1]);
			document.getElementById("gridbox").style.height=lovHeight + "px";
			document.getElementById("lovform").style.width=lovWidth+"px";
		}
		
		lov_type = lov_type.substring(1,lov_type.length);
		lov_sort = lov_sort.substring(1,lov_sort.length);
		toolTip = toolTip.substring(1,toolTip.length);
		lov_type=lov_type
		lov_sort=lov_sort
		toolTip=toolTip
		lov_align=lov_align
		lov_width=lov_width
		mygrid = new dhtmlXGridObject('gridbox');
		mygrid.setImagePath("../jslib/dhtmlxSuite_v44_pro/codebase/imgs/");
		mygrid.setHeader(lov_heading);
		var attatchHeaderStr="";
		var lov_headingArray=lov_heading.split(",");
		for(var hdr=0;hdr<lov_headingArray.length;hdr++)
		{
			if(hdr==0)
			{
				attatchHeaderStr="#text_filter";
			}
			else
			{
				attatchHeaderStr=attatchHeaderStr+",#text_filter";
			}
		}
		//alert(lov_width+"..."+lov_align);
		
		mygrid.attachHeader(attatchHeaderStr);
		mygrid.setSkin("dhx_skyblue");
		mygrid.setInitWidths(lov_width);
		mygrid.setColAlign(lov_align);
		mygrid.setColTypes(lov_type);
		mygrid.setColSorting(lov_sort);
		mygrid.attachEvent("onEnter",cclose);
		mygrid.attachEvent("onRowDblClicked",cclose);
		var baseurl=document.URL;
		var projectName=baseurl.split("/");
		projectName=projectName[3];
		var projectNameLength=projectName.length;
		var lovfile = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
		lovfile=lovfile+filePath+fileName;
		//alert(lovfile);
		mygrid.init();
		mygrid.enableSmartRendering(true,10);
		mygrid.enableTooltips(toolTip);
		//alert("!");
		try
		{
			mygrid.startFastOperations();
			//mygrid.setCSVDelimiter("!!!!");
			mygrid.clearAndLoad(lovfile,function()
								{
									afterXmlLoadLov();
								},'xml');
			mygrid.stopFastOperations();
		}
		catch(e){}
	}	
}

function afterXmlLoadLov()
{
	window.status="in afterXmlLoadLov function table name ";
	if(mygrid.getRowsNum()>0)
	{
		document.getElementById('gridbox').focus();
		mygrid.selectRow(0,false);
		rows=mygrid.getRowsNum();
		//find_value(rows);
	}
}

function pgcancel()
{
	//alert(valstr);
	//setWindowReturnValue(valstr);
	try
	{
		mygrid.filterByAll();
	}catch(e){}
	CloseWindow();
}
function cclose()
{
	//alert("In CClose");
	try
	{
		mygrid.filterByAll();
	}catch(e){}
	var id = mygrid.getSelectedId();
	rows = mygrid.getRowsNum();
	col = mygrid.getColumnCount();

	if(id == null)
	{
//		alert("Atleast One Row Should Be Selected");
		showAlert("4000^]","","",1);
	}
	else
	{
		valstr="";
		for(j=0;j<col;j++)
		{
			valstr = valstr + "!!!!" + mygrid.cells(id,j).getValue(); 
		}
		valstr =valstr.replace("!!!!","");
		valstr = valstr.substring(0,valstr.length);		
		setWindowReturnValue(valstr);
		CloseWindow();
	}
}

function keyListener(key)
{
	if(key == "ESC")
	{
		pgcancel();
	}
	try
       {
               var e = e? e : window.event;
               var t = e.target? e.target : e.srcElement? e.srcElement : null;
			   
               if( t.id=="" && key == "ENTER")
               {
                       cclose();
               }
       }catch(e){}
}

window.onerror=stoperror;
function stoperror(message,url,linenumber)
{
//	if(message.indexOf("selectNodes")==-1)
//	if(linenumber!="10")
	{
//		alert("url:"+url+ "message:"+message+" linenumber:"+linenumber);
	}
	return true;
}
// Prevent the backspace key from navigating back.
$(document).unbind('keydown').bind('keydown', function (event) {
    var doPrevent = false;
	var k=event.keyCode;
    var d = event.srcElement || event.target;
	buttonId=d.id;
    if (k == 8) 
	{
        var d = event.srcElement || event.target;
        if ((d.tagName.toUpperCase() === 'INPUT' && 
             (
                 d.type.toUpperCase() === 'TEXT' ||
                 d.type.toUpperCase() === 'PASSWORD' || 
                 d.type.toUpperCase() === 'FILE' || 
                 d.type.toUpperCase() === 'SEARCH' || 
                 d.type.toUpperCase() === 'EMAIL' || 
                 d.type.toUpperCase() === 'NUMBER' || 
                 d.type.toUpperCase() === 'DATE' )
             ) || 
             d.tagName.toUpperCase() === 'TEXTAREA') {
            doPrevent = d.readOnly || d.disabled;
        }
        else {
            doPrevent = true;
        }
    }
//	alert(key+"==="+doPrevent);

    if (doPrevent) {
        event.preventDefault();
    }
});
