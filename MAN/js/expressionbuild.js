var tablelist = "";
var grid1_data = "";
var grid2_data = "";
var grid3_data = "";
var grid4_data = "";
var itemName="";
var curpos=0;
var doClick=true;

function extraOnProgramLoad()
{
	//datafiltermap_obj = getGridObject("datafiltermap");
	
	document.getElementById("expression").focus();
	document.getElementById("expression").value="";
	
	var query = location.search.substring(1);
	//alert("query    "+query);
	
	var qry_id = "";
	var qry_list = "";
	var tables = "";
	if(query!="")
	{
		
		var paraList=query.split("&");
		//for(var i=0;i<paraList.length;i++)
		{
			tables = paraList[0];
			qry_id = paraList[2];
			qry_list = paraList[1];
		}
		//alert(tables+" "+qry_id+" "+qry_list);
		
		var tab = tables.split("=");
		var qr_id = qry_id.split("=");
		var qr_list = qry_list.split("=");
		
		tables = tab[1];
		qry_id = qr_id[1];
		qry_list = qr_list[1];
		//alert("Table "+tables+" ID "+qry_id+" LIST "+qry_list);
		
		var qry_grid1 = "select table_code,column_code,((select qrybddef_aliastablename from qurybuilddefhdr where qrybddef_tablecode=table_code) ||'.'||column_code) tablecolumncode,  ((select qrybddef_aliastablename from qurybuilddefhdr where qrybddef_tablecode=table_code) ||'.'||column_alias) alias, ((select qrybddef_tablename  from qurybuilddefhdr where qrybddef_tablecode=table_code) ||'.'||column_name) title from qurybuilddeftlr where column_name is not null and instr(',"+tables+",',','||table_code||',')!=0 order by alias";
		newExecuteQuery("qurybuilddeftlr",'nill',"jsplib/exeLoadData.jsp","n","MAN",'detail',qry_grid1);
		//alert("First Grid Com");
		
		var qry_grid2 = "select dfm_tablecode table_code1,dfm_columncode column_code1, dfm_aliasname tablecolumncode1,((select qrybddef_aliastablename from qurybuilddefhdr where qrybddef_tablecode=dfm_tablecode) ||'.'||dfm_aliascode) alias1,(select qrybddef_tablename from qurybuilddefhdr where qrybddef_tablecode=dfm_tablecode) title1,dfm_cmpoprtr cmpoprtr from datafiltermap where instr('"+tables+"' ,','||dfm_tablecode||',')!=0 and DFM_DEFID = '"+qry_id+"' order by alias1";
		newExecuteQuery("qurybuilddeftlrdummy",'nill',"jsplib/exeLoadData.jsp","n","MAN",'detail',qry_grid2);
		//alert("Second Grid Com");
		
		var qry_grid3 = "select SF_FUNCNAME, SF_DESCR, SF_USAGE from STD_FUNCT where SF_TYPE = 'D' order by SF_FUNCNAME";
		newExecuteQuery("std_funct",'nill',"jsplib/exeLoadData.jsp","n","MAN",'detail',qry_grid3);
		//alert("Third Grid Com");
		
		var qry_grid4 = "select SF_FUNCNAME, SF_DESCR, SF_ARGUMENTS, SF_USAGE from STD_FUNCT where SF_TYPE = 'U' order by SF_FUNCNAME"
		newExecuteQuery("std_funct2",'nill',"jsplib/exeLoadData.jsp","n","MAN",'detail',qry_grid4);
		//alert("Fourth Grid Com");
		
	}
	else
	{
		alert("Please Fetch Records in Table");	
	}
}

function extraOnFieldFocus(currentObject)
{
	
}

//calling current cursor position
function doGet(currentObject)
{
	//if(currentObject.id == "expression")
	{
		doClick=true;
		itemName = document.getElementById("expression");
		curpos = doGetCaretPosition(itemName);
	}
}
function extraOnFieldBlur(currentObject)
{
	if(currentObject.id == "expression")
	{
		document.getElementById("dummy_expression").value = document.getElementById("expression").value;
	}
}
function extraDoOnCheck(rowId, cellInd, state)
{
	
	
}
function preValidation(gridobj,rowno,colno,colnm,colval)
{
	//cursor on first editable column of last row at that time if validation not required of that column 
	//then this last row delete using this doOnPreValidation function can do
	var status=doOnPreValidation(gridobj,rowno,colno,colnm,colval); 
	return status;
}

function doOnExtraCellFocus(gridobj,rowno,colno,colnm,colval)
{
	/*
	//alert("colnm "+colnm);
	var selectedrow_grid1 = datafiltermap_obj.getSelectedId();
	//alert("selectedrow_grid1 "+selectedrow_grid1);
	
	var table_name = get_field_value('datafiltermap','dfm_tablecode',rowno-1); 
	//alert("table_name "+table_name);
	var column_name = get_field_value('datafiltermap','dfm_columncode',rowno-1);
	//alert("column_name "+column_name);
	
	var getdatatype="select  data_type from user_tab_columns where table_name = '"+table_name+"' and column_name = '"+column_name+"'";
	newExecuteQuery("datafiltermap",'',"jsplib/exeLoadData.jsp","n","MAN",'detail',getdatatype);
	var col_type = getResultData;
	//alert("col_type "+col_type);
	*/
}

function extra_cell_validation(gridobj,rowno,colno,colnm,colval)
{
	
	var selectedrow_grid1 = gridobj.getSelectedId();
	//alert("selectedrow_grid1 "+selectedrow_grid1);
	
	var status=doOnExtraCellValidation(gridobj,rowno,colno,colnm,colval);
	return status;
}

function doOnRowSelected(id)
{	
	if(this == getGridObject("qurybuilddeftlr"))
	{
		//alert("In qurybuilddeftlr");
		grid1_data = get_field_value('qurybuilddeftlr','tablecolumncode',Number(id)-1);
		//alert("value "+grid1_data);
	}
	
	if(this == getGridObject("qurybuilddeftlrdummy"))
	{
		//alert("In qurybuilddeftlrdummy");
		grid2_data = get_field_value('qurybuilddeftlrdummy','tablecolumncode1',Number(id)-1);
		//alert("value "+grid2_data);
	}
	
	if(this == getGridObject("std_funct"))
	{
		//alert("In std_funct");
		grid3_data = get_field_value('std_funct','sf_funcname',Number(id)-1);
		//alert("value "+grid3_data);
	}
	
	if(this == getGridObject("std_funct2"))
	{
		//alert("In std_funct2");
		grid4_data = get_field_value('std_funct2','sf_funcname1',Number(id)-1);
		grid4_data = grid4_data + "(" + get_field_value('std_funct2','sf_arguments1',Number(id)-1) + ")";
		//alert("value "+grid4_data);
	}
	
	doOnRowSelected_V1(this);
}

/*
function Grid1Click()
{
	/*
	var pre_val = document.getElementById("expression").value ;
	pre_val = pre_val.replace(/^\s+|\s+$/g, '');
	
	if (document.selection) 
	{
        document.getElementById("expression").focus();
        sel = document.selection.createRange();
        sel.text = "fgdfgdfg ";
    }
	
	//document.getElementById("expression").value = pre_val + " " + grid1_data;
}

function hhh () {
 
	var CaretPos = 0;
	// IE Support
	if (document.selection) {
 		var ctrl = document.getElementById("expression");
		ctrl.focus ();
		var Sel = document.selection.createRange ();
 		alert(Sel);
		Sel.moveStart ('character', -ctrl.value.length);
 
		CaretPos = Sel.text.length;
	}
	// Firefox support
	else if (ctrl.selectionStart || ctrl.selectionStart == '0')
		CaretPos = ctrl.selectionStart;
 	alert("CaretPos "+CaretPos);
	//return (CaretPos);
}
*/

function Grid1Click()
{
	if(grid1_data != "")
	{
		//var pre_val = document.getElementById("expression").value ;
		//pre_val = pre_val.replace(/^\s+|\s+$/g, '');
		//document.getElementById("expression").value = pre_val + " " + grid1_data;
		
		//alert("curpos "+curpos);
		itemName = document.getElementById("expression");
		setCaretPosition(itemName,curpos,grid1_data);
	}
	else
	{
		alert("Please Select Row From Following Grid");	
	}
}

function Grid2Click_From()
{
	if(grid2_data != "")
	{
		/*
		var pre_val = document.getElementById("expression").value ;
		pre_val = pre_val.replace(/^\s+|\s+$/g, '');
		document.getElementById("expression").value = pre_val + " " + ":" + grid2_data + ".fromval";
		*/
		grid2_data = ":" + grid2_data + ".fromval";
		//alert(grid2_data);
		itemName = document.getElementById("expression");
		setCaretPosition(itemName,curpos,grid2_data);
	}
	else
	{
		alert("Please Select Row From Following Grid");	
	}
}

function Grid2Click_To()
{
	if(grid2_data != "")
	{
		/*
		var pre_val = document.getElementById("expression").value ;
		pre_val = pre_val.replace(/^\s+|\s+$/g, '');
		document.getElementById("expression").value = pre_val + " " + ":" + grid2_data + ".toval";
		*/
		grid2_data = ":" + grid2_data + ".toval";
		itemName = document.getElementById("expression");
		setCaretPosition(itemName,curpos,grid2_data);
	}
	else
	{
		alert("Please Select Row From Following Grid");	
	}
}

function Grid3Click()
{
	if(grid3_data != "")
	{
		/*
		var pre_val = document.getElementById("expression").value ;
		pre_val = pre_val.replace(/^\s+|\s+$/g, '');
		document.getElementById("expression").value = pre_val + " " + grid3_data;
		*/
		
		itemName = document.getElementById("expression");
		setCaretPosition(itemName,curpos,grid3_data);
	}
	else
	{
		alert("Please Select Row From Following Grid");	
	}
}

function Grid4Click()
{
	if(grid4_data != "")
	{
		/*	
		var pre_val = document.getElementById("expression").value ;
		pre_val = pre_val.replace(/^\s+|\s+$/g, '');
		document.getElementById("expression").value = pre_val + " " + grid4_data;
		*/
		
		itemName = document.getElementById("expression");
		setCaretPosition(itemName,curpos,grid4_data);
	}
	else
	{
		alert("Please Select Row From Following Grid");	
	}
}

function myKeyListener(ev,sad)
{
  return;
}

function save_fun()
{  	
	/*
	var qr="select count(*) from qurybuilddefhdr where qrybddef_tablecode='"+document.getElementById('qrybddef_tablecode').value+"'";
	newExecuteQuery("","","jsplib/exeLoadData.jsp","n","MAN",'master',qr);
	//alert("SAVE getResultData "+getResultData);
	var f=Number(getResultData);
	if(Number(f)>0)
	{
		exeQryFlag=1;
	}
	else
	{
		exeQryFlag=0;
	}
	*/	
	doOnSave();
}

function afterExecuteQuery(tableName)
{   
 	if(exeQryFlag==1)
	{
		//alert(1);
		//document.getElementById('qry_status').value = 'Valid';
	}
}
 
function onTabInt()
{
	//data_tabbar.setOnSelectHandler(tabSelect);
}
function tabSelect(clickTab,exitTab)
{
	return true;
}

function doGetCaretPosition(ctrl) {
	var CaretPos = 0;	// IE Support
	if (document.selection) {
	//ctrl.focus();
	
		var Sel = document.selection.createRange ();
		Sel.moveStart ('character', -ctrl.value.length);

		CaretPos = Sel.text.length;
	}
	// Firefox support
	else if (ctrl.selectionStart || ctrl.selectionStart == '0')
		CaretPos = ctrl.selectionStart;
		//alert(CaretPos+"=="+ctrl.id);
		document.getElementById("demo").value = CaretPos;
	return (CaretPos);
}

function setCaretPosition(ctrl, pos, grid_data)
{
	//alert(ctrl.id+" "+grid_data);
	if(doClick)
	{
		if(ctrl.setSelectionRange)
		{
			ctrl.focus();
			ctrl.setSelectionRange(pos,pos);
		}
		else if (ctrl.createTextRange) {
			var range = ctrl.createTextRange();
			range.collapse(true);
			range.moveEnd('character', pos);
			range.moveStart('character', pos);
			range.select();
		}
		//alert("value "+grid1_data);
		var valStr=ctrl.value;
		//alert(pos+" 1"+valStr.substring(0,pos-1)+"==="+valStr.substring(Number(pos)+1));
		valStr=valStr.substring(0,pos)+grid_data+valStr.substring(Number(pos));
		//alert("grid_data "+grid_data);
		ctrl.value=valStr;
		
	}
	else
	{
		//alert(11);
		var valStr = ctrl.value;
		valStr = valStr+" "+grid_data;
		ctrl.value = valStr;
	}
	doClick=false;
	
	//alert("valStr "+valStr);
	document.getElementById("dummy_expression").value = valStr;
}


function getCursorPos(input)
{
    if ("selectionStart" in input && document.activeElement == input) {
        return {
            start: input.selectionStart,
            end: input.selectionEnd
        };
    }
    else if (input.createTextRange) {
        var sel = document.selection.createRange();
        if (sel.parentElement() === input) {
            var rng = input.createTextRange();
            rng.moveToBookmark(sel.getBookmark());
            for (var len = 0;
                     rng.compareEndPoints("EndToStart", rng) > 0;
                     rng.moveEnd("character", -1)) {
                len++;
            }
            rng.setEndPoint("StartToStart", input.createTextRange());
            for (var pos = { start: 0, end: len };
                     rng.compareEndPoints("EndToStart", rng) > 0;
                     rng.moveEnd("character", -1)) {
                pos.start++;
                pos.end++;
            }
			document.getElementById("demo").value = pos;
            return pos;
        }
    }
    return -1;
}
