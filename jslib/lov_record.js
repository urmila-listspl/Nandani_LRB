var mygrid=null;
var data="";
var rows =0;
var col =0;
var sel_id=0;
var baseurl=document.URL;
var retstr = null;


function aa()
{
	var lov = window.dialogArguments;
	if(lov == null)
	{
		window.close();
	}
	else
	{
		if(typeof document.addEventListener!='undefined')
		{
			document.addEventListener('keydown', killBackSpace, false);
		}
		else if(typeof document.attachEvent!='undefined')
		{
			document.attachEvent('onkeydown', killBackSpace);
		}
		else
		{
		if(document.onkeydown!=null)
		{
			var oldOnkeydown=document.onkeydown;
			document.onkeydown=function(e)
			{
				oldOnkeydown(e);
				killBackSpace(e);
			};
		}
		else
		{
			document.onkeydown=killBackSpace;
		}
		}
		var filePath = lov.filePath;
		var fileName = lov.fileName;
		var lov_heading = lov.colhead;
		var lov_width = lov.colwidth;
		var lov_align = lov.colalign;
		var lov_find = lov.find;
		var lovquery = lov.qry;
		var lov_type = "";
		var lov_sort=lov.colsort;
		var lov_find = lov.find;
		var okLabel=lov.okLabel ;
		var cancelLabel=lov.cancelLabel ;
		var findLabel=lov.findLabel;
		alt_bean=lov.alt_bean;
		dictLabelArray = lov.dictLabelArray;
		localeName=lov.localeName;
		var type = lov_width.split(",");
		document.getElementById('ok').value=okLabel;
		document.getElementById('cancel').value=cancelLabel;
		document.getElementById('but_find').value=findLabel;
		document.getElementById('lblFind').innerHTML=findLabel;
		var wd=0;
		var lw=lov_width.split(",");
		var toolTip;
		for(var i=0;i<type.length;i++)
		{
			lov_type = lov_type + ",ro"; 
			lov_sort = lov_sort + ",str";
			toolTip = toolTip +",false";
			
			wd=wd+lw[i]*1;
		}
		document.getElementById("gridbox").style.width=wd+10;
		lov_type = lov_type.substring(1,lov_type.length);
		lov_sort = lov_sort.substring(1,lov_sort.length);
		toolTip = toolTip.substring(1,toolTip.length);
		mygrid = new dhtmlXGridObject('gridbox');
		mygrid.setImagePath("../images/");
		mygrid.setHeader(lov_heading);
		mygrid.setInitWidths(lov_width);
		mygrid.setColAlign(lov_align);
		mygrid.setColTypes(lov_type);
		mygrid.setColSorting(lov_sort);
		var baseurl=document.URL;
		var projectName=baseurl.split("/");
		projectName=projectName[3];
		var projectNameLength=projectName.length;
		var lovfile = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
		lovfile=lovfile+filePath+fileName;
		mygrid.init();
		mygrid.enableTooltips(toolTip);
		try
		{
			mygrid.loadXML(lovfile,afterXmlLoadLov);
		
		}
		catch(e){}
		if (lov_find!="")
		{
		  document.getElementById('txt_find').value=lov_find+"%";
		 // alert("The Process Will Take Some Time..");
//		  window.setTimeout("Click()", 10000000000000);
		  
		}
        else
        {
		 document.getElementById('txt_find').focus();
		 
		}
	}	
}

function afterXmlLoadLov()
{
	window.status="in afterXmlLoadLov function table name ";
	if(mygrid.getRowsNum()>0)
	{
		mygrid.selectRow(mygrid.getRowIndex(1),true);
		rows=mygrid.getRowsNum();
		find_value(rows);
	}
}

function find_value(rows)
{
	var to_find = document.getElementById('txt_find').value;
	to_find=RemoveSpaces(to_find);
	if(to_find!='%')
	{
		
	
	var fnd_flg = 0,colno_cnt_flg = 0;
	var tot_len = to_find.length;
	var chk_len = tot_len;
	rows = mygrid.getRowsNum();
	col = mygrid.getColumnCount();

	var colno = 0,colno_cnt = 0;
	var new_substr = to_find;
	var chkstr = to_find.substring(tot_len-1,tot_len);
	if(chkstr != '%')
	{
		//showAllRow(mygrid);
		mygrid.setSelectedRow(1);
		//alert("Invalid Argument");
		showAlert("10306^","","",1);
		return;
	}
		
	while(colno_cnt < chk_len)
	{
		var prcnt_ind = new_substr.indexOf('%');
		to_find = new_substr.substring(0,prcnt_ind);
		if(to_find.length > 0 )
		{
			colno_cnt_flg = 1;
			break;
		}
		tot_len = new_substr.length;
		new_substr = new_substr.substring(prcnt_ind+1,tot_len);
		colno_cnt = (colno_cnt*1) + 1;
	}

	if(colno_cnt_flg == 0 || colno_cnt >= col)
	{
		//showAllRow(mygrid);
//		alert("Invalid Argument");
		showAlert("10306^","","",1);
		return;
	}
	var len = to_find.length;
	for(var i=1;i<=rows;i++)
	{
		var val = mygrid.cells(i,colno_cnt).getValue(); 
//		var match_val = val;//.substring(0,len);
		var match_val = val.substring(0,len);
		match_val=RemoveSpaces(match_val).toUpperCase();
		if(match_val.indexOf(to_find.toUpperCase())!=-1)
		{
//		        mygrid.setRowHidden(i,false);
			mygrid.setSelectedRow(i);
			fnd_flg = 1;
			break;
		}
/*		else
		{
		        mygrid.setRowHidden(i,true);
		}*/
	}

	if(fnd_flg == 0)
	{
		//alert("Record Not Found");
		showAlert("1509^","","",1);
	}
	else
	{
		document.getElementById('txt_find').focus();
	}
  }
}

function pgcancel()
{
	var retobj = new Object();
	retobj.retstr = null;
	window.returnValue = retobj;
	window.close();
}
function cclose()
{
	var id = mygrid.getSelectedId();
	rows = mygrid.getRowsNum();
	col = mygrid.getColumnCount();

	var valstr = "";
	if(id == null)
	{
//		alert("Atleast One Row Should Be Selected");
		showAlert("4000^]","","",1);
	}
	else
	{
		for(j=0;j<col;j++)
		{
			valstr = valstr + "," + mygrid.cells(id,j).getValue(); 
		}
		valstr = valstr.substring(1,valstr.length);
		var retobj = new Object();
		retobj.retstr = valstr;
		window.returnValue = retobj;
		window.close();
	}
}

function showAllRow(gridObj)
{
  rows = mygrid.getRowsNum();
  for(i=1;i<=rows;i++)
  {
    gridObj.setRowHidden(i,false);
  }
}

function keyListener(key)
{
	if(key == "ESC")
	{
		var retobj = new Object();
		retobj.retstr = null;
		window.returnValue = retobj;
		window.close();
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
