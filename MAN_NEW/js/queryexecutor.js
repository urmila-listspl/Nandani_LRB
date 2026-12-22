var datafiltermap_obj = "";
function extraOnProgramLoad()
{
	datafiltermap_obj = getGridObject("datafiltermap");
	document.getElementById("SaveResume").style.visibility = "hidden";
	document.getElementById("Save").style.visibility = "hidden";
	
	document.getElementById('Run_Report_Excel').onclick = function()
	{
		//alert("!");
		exportData(this);
	};
}

function extraOnFieldFocus(currentObject)
{
	
	//document.getElementById("defineqryr").style.height  = 1500;
}

function extraOnFieldBlur(currentObject)
{
	/*
	if(currentObject.id == 'drqmhdr_defid')	
	{
		var qry_id = document.getElementById("drqmhdr_defid").value;
		alert("qry_id "+qry_id);
		var qry_loadexecutor = "select dfm_defid, dfm_tablecode ,dfm_columncode, '' column_name, '' column_alias, dfm_cmpoprtr, dfm_valuefrom, dfm_valueto from datafiltermap where dfm_defid = '"+qry_id+"' and dfm_columncode is not null union select dfm_defid, dfm_tablecode ,dfm_columncode, '' column_name, DFM_ALIASNAME, dfm_cmpoprtr, dfm_valuefrom, dfm_valueto from datafiltermap where dfm_defid = '"+qry_id+"' and dfm_columncode is null";
		newExecuteQuery("datafiltermap",'nill',"jsplib/exeLoadData.jsp","n","MAN",'detail',qry_loadexecutor);
		//alert("First Grid Com");	
	}
	*/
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
	
}

function extra_cell_validation(gridobj,rowno,colno,colnm,colval)
{
	
	var selectedrow_grid1 = datafiltermap_obj.getSelectedId();
	//alert("selectedrow_grid1 "+selectedrow_grid1);
	//var table_name = get_field_value('datafiltermap','dfm_tablecode',rowno-1); 
	//alert("table_name "+table_name);
	
	if(colnm == "dfm_valuefrom")
	{
		
		
		var col_alias = datafiltermap_obj.cells(selectedrow_grid1,getColumnNo(datafiltermap_obj,"dfm_aliasname")).getValue();
		//alert("col_alias "+col_alias);
		
		//old query
		//var getdatatype="select  data_type from user_tab_columns where table_name = '"+table_name+"' and column_name = '"+column_name+"'";
		var getdatatype = "select get_fieldtype('"+col_alias+"') from dual";
		newExecuteQuery("dual",'',"jsplib/exeLoadData.jsp","n","MAN",'detail',getdatatype);
		var col_type = getResultData;
		//alert("col_type "+col_type);
		
		if(col_type == 'D')
		{
			//alert("In date ");
			
			setPropertyValue('datafiltermap','dfm_valuefrom','lovqry','commondatelov');
			setPropertyValue('datafiltermap','dfm_valueto','lovqry','commondatelov');
			/*setPropertyValue('datafiltermap','dfm_valueto','format_mask','dd/mm/yyyy');
			setPropertyValue('datafiltermap','dfm_valuefrom','format_mask','dd/mm/yyyy');
			setPropertyValue('datafiltermap','dfm_valueto','datatype','date');
			setPropertyValue('datafiltermap','dfm_valuefrom','datatype','date');*/
			
			setPropertyValue('datafiltermap','dfm_valueto','format_mask','`');
			setPropertyValue('datafiltermap','dfm_valuefrom','format_mask','`');
			setPropertyValue('datafiltermap','dfm_valueto','datatype','varchar2');
			setPropertyValue('datafiltermap','dfm_valuefrom','datatype','varchar2');
			
			//alert(getPropertyValue('datafiltermap','dfm_valuefrom','format_mask'));
			
		}
		else
		{
			
			//alert("In else");
			setPropertyValue('datafiltermap','dfm_valuefrom','lovqry','commonlov');
			setPropertyValue('datafiltermap','dfm_valueto','lovqry','commonlov');   
			setPropertyValue('datafiltermap','dfm_valueto','format_mask','`');
			setPropertyValue('datafiltermap','dfm_valuefrom','format_mask','`');
			setPropertyValue('datafiltermap','dfm_valueto','datatype','varchar2');
			setPropertyValue('datafiltermap','dfm_valuefrom','datatype','varchar2');
			
			/*var ret = forDataType(col_type,colval);
			//alert(ret);
			if(ret == false)
			{
				alert("Please Enter Proper Value");
				return false;
			}*/
		}
		
	}
	
	if(colnm == "dfm_valueto")
	{
		var col_alias = datafiltermap_obj.cells(selectedrow_grid1,getColumnNo(datafiltermap_obj,"dfm_aliasname")).getValue();
		//alert("col_alias "+col_alias);
		
		//old query
		//var getdatatype="select  data_type from user_tab_columns where table_name = '"+table_name+"' and column_name = '"+column_name+"'";
		var getdatatype = "select get_fieldtype('"+col_alias+"') from dual";
		newExecuteQuery("dual",'',"jsplib/exeLoadData.jsp","n","MAN",'detail',getdatatype);
		var col_type = getResultData;
		//alert("col_type "+col_type);
		
		var ret = forDataType(col_type,colval);
		//alert(ret);
		if(ret == false)
		{
			alert("Please Enter Proper Value");
			return false;
		}
		
	}
	var status=doOnExtraCellValidation(gridobj,rowno,colno,colnm,colval);
	return status;
}

function doOnRowSelected(id)
{
	//alert("id "+id);
	
	var selectedrow_grid1 = datafiltermap_obj.getSelectedId();
	//alert("selectedrow_grid1 "+selectedrow_grid1);
	
		
	var get_operator = datafiltermap_obj.cells(id,getColumnNo(datafiltermap_obj,"dfm_cmpoprtr")).getValue();
	//alert(get_operator);
	
	if(get_operator.indexOf("=")!=-1)
	{
		//alert(1);
		setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ed');
		setPropertyValue('datafiltermap','dfm_valueto','column_type','ro');
	}
	if(get_operator=='BETWEEN')
	{   
		setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ed');
		setPropertyValue('datafiltermap','dfm_valueto','column_type','ed');
	}
	if(get_operator=='LIKE')
	{
		setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ed');
		setPropertyValue('datafiltermap','dfm_valueto','column_type','ro');
	}
	if(get_operator=='IN')
	{
		setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ed');
		setPropertyValue('datafiltermap','dfm_valueto','column_type','ro');
	}
	if(get_operator=='NOT IN')
	{
		setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ed');
		setPropertyValue('datafiltermap','dfm_valueto','column_type','ro');
	}
	if(get_operator=='IS NOT NULL')
	{
		setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ro');
		setPropertyValue('datafiltermap','dfm_valueto','column_type','ro');
	}
	if(get_operator=='IS NULL')
	{
		setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ro');
		setPropertyValue('datafiltermap','dfm_valueto','column_type','ro');
	}
	
	//var table_name = get_field_value('datafiltermap','dfm_tablecode',selectedrow_grid1-1); 
	//alert("table_name "+table_name);
	
	var col_alias = get_field_value('datafiltermap','dfm_aliasname',selectedrow_grid1-1);
	//alert("col_alias "+col_alias);
	
	var getdatatype1 = "select get_fieldtype('"+col_alias+"') from dual";
	newExecuteQuery("dual",'',"jsplib/exeLoadData.jsp","n","MAN",'detail',getdatatype1);
	var col_type = getResultData;
	//alert("col_type "+col_type);
	
	if(col_type=='D')
	{ 
		//alert(getResultData);
		setPropertyValue('datafiltermap','dfm_valuefrom','lovqry','commondatelov');
		setPropertyValue('datafiltermap','dfm_valueto','lovqry','commondatelov');
		/*setPropertyValue('datafiltermap','dfm_valueto','format_mask','dd/mm/yyyy');
		setPropertyValue('datafiltermap','dfm_valuefrom','format_mask','dd/mm/yyyy');
		setPropertyValue('datafiltermap','dfm_valueto','datatype','date');
		setPropertyValue('datafiltermap','dfm_valuefrom','datatype','date');*/
		
		setPropertyValue('datafiltermap','dfm_valueto','format_mask','`');
		setPropertyValue('datafiltermap','dfm_valuefrom','format_mask','`');
		setPropertyValue('datafiltermap','dfm_valueto','datatype','varchar2');
		setPropertyValue('datafiltermap','dfm_valuefrom','datatype','varchar2');
		
		
		//alert(getPropertyValue('datafiltermap','dfm_valuefrom','format_mask'));
		
	}
	else
	{
		setPropertyValue('datafiltermap','dfm_valuefrom','lovqry','commonlov');
		setPropertyValue('datafiltermap','dfm_valueto','lovqry','commonlov');   
		setPropertyValue('datafiltermap','dfm_valueto','format_mask','`');
		setPropertyValue('datafiltermap','dfm_valuefrom','format_mask','`');
		setPropertyValue('datafiltermap','dfm_valueto','datatype','varchar2');
		setPropertyValue('datafiltermap','dfm_valuefrom','datatype','varchar2'); 
	}
	
	doOnRowSelected_V1(this);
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
var arr_valuefrom = "";
var arr_valueto = "";
function afterExecuteQuery(tableName)
{   
	//first set the old value to array
	var rows = datafiltermap_obj.getRowsNum();
	//alert("rows "+rows);
	arr_valuefrom = new Array(rows);
	arr_valueto = new Array(rows);
	for(var i=1;i<=rows;i++)
	{
		var old_valuefrom = datafiltermap_obj.cells(i,getColumnNo(datafiltermap_obj,"dfm_valuefrom")).getValue();
		//alert("old_valuefrom "+old_valuefrom);
		var old_valueto = datafiltermap_obj.cells(i,getColumnNo(datafiltermap_obj,"dfm_valueto")).getValue();
		//alert("old_valuefrom "+old_valuefrom);
		arr_valuefrom[i-1] = old_valuefrom;
		arr_valueto[i-1] = old_valueto;
		//datafiltermap_obj.cells(selectedrow_grid1,getColumnNo(datafiltermap_obj,'hide_valuefrom')).setValue(old_valuefrom);
	}
	//alert(arr_valuefrom.length);
	for(var i=0;i<arr_valuefrom.length;i++)
	{
		//alert(arr_valuefrom[i]);
		//alert(arr_valueto[i]);
	}
	
	
 	if(exeQryFlag==1)
	{
		//alert(1);
		document.getElementById('qry_status').value = 'Valid';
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

function executeQuery()
{
	var qry_id = document.getElementById("drqmhdr_defid").value;
	saveAndResume();
	var car = {type:"Fiat", model:500, color:"white"};
	var j_arr = new Array();
	j_arr.push("Saab");
	j_arr.push("cxzvz");
	j_arr.push("xczvzx");
	var ret_val = window.showModalDialog("../jspservlet/commonDisplay.jsp?qr_id="+qry_id+"&param=C",null,"dialogHeight:400px;dialogWidth:900px;dialogLeft:100px;dialogTop:100px;scrollbars=yes"); 
}

function returnValue_fun(ret_val, url)
{
	var val_split = ret_val.split("~");
	var qry_id = document.getElementById("drqmhdr_defid").value;
	if(val_split[0] == 'I')
	{
		document.getElementById("qry_status").value = "Invalid";	
	}
	else
	{
		document.getElementById("qry_status").value = "Valid";
	}
	loadGrid(ret_val,qry_id,'defrepqrymaptlr');
}



/*
function executeQuery1()
{
	//alert("In execute");
	//forcefully call the save and resume to save new values
	var table_code = get_field_value('datafiltermap','dfm_tablecode',1);
	//alert("table_code "+table_code);
	var qry_id = document.getElementById("drqmhdr_defid").value;
	//alert("qry_id "+qry_id);
	saveAndResume();
	//get the oracle sequence
	var qry_orcl_seq = "select QUERY_TRANSACTID.nextval from dual";
	newExecuteQuery("qry_orcl_seq","","jsplib/exeLoadData.jsp","n","MAN",'master',qry_orcl_seq);
	//alert(getResultData);
	var curr_orcl_sequence = getResultData;
	//call the generate procedure
	var call_proc = "generate_query('"+qry_id+"',"+curr_orcl_sequence+",'Q')";
	//alert(call_proc);
	call_ajax(call_proc);
	//alert(getResultData);
	if(getResultData.indexOf('Success')!=-1)
	{
		
		var qry_chkstatus="select STATUS from QUERY_STATUS where NUMID = "+curr_orcl_sequence;
		newExecuteQuery("qry_chkstatus","","jsplib/exeLoadData.jsp","n","MAN",'master',qry_chkstatus);	
		//alert("qry_chkstatus "+getResultData);
		
		if(getResultData == "E")
		{	
			//alert("In E");
			for(var i=0;i<arr_valuefrom.length;i++)
			{
				//alert(datafiltermap_obj.cells(i+1,getColumnNo(datafiltermap_obj,"dfm_valuefrom")).getValue());
				//alert(arr_valuefrom[i]);
				datafiltermap_obj.cells(i+1,getColumnNo(datafiltermap_obj,'dfm_valuefrom')).setValue(arr_valuefrom[i]);
				datafiltermap_obj.cells(i+1,getColumnNo(datafiltermap_obj,'dfm_valueto')).setValue(arr_valueto[i]);
				//alert(i);
			}
			saveAndResume();
		}
		else
		{
			//alert("In sucess");
			var qry_show="select cast(MESSAGE as varchar2(4000)) as col from QUERY_STATUS where NUMID = "+curr_orcl_sequence;
			newExecuteQuery("qry_show","","jsplib/exeLoadData.jsp","n","MAN",'master',qry_show);
			//alert("qry_show "+getResultData);
			var final_query = getResultData;
			//alert("final_query "+final_query);
			
			//display data in grid(fetch query)
			var qry_gridinit = "select DRQM_CEALIASCODE, DRQM_ALIGN, DRQM_WIDTH from DEFREPQRYMAPTLR where DRQM_DEFID = '"+qry_id+"' and DRQM_SELECT = 'Y' order by DRQM_DISPSEQ";
			newExecuteQuery("qry_gridinit","","jsplib/exeLoadData.jsp","n","MAN",'master',qry_gridinit);
			//alert("qry_gridinit "+getResultRowData);
			
			//get data for initialization og grid
			var header = "";
			var width = "";
			var align = "";
			var types = "";
			var col_sort = "";
			var rows = getResultRowData.split("#");
			for(var i=1;i<rows.length-1;i++)
			{
				//alert("rows "+rows[i]);
				var row_col = rows[i].split("~");
				//alert("row_col "+row_col[0]);
	
				//ads the extra column('AGGR Summary') when grand summary is required
				var extra_colcond = "select ADD_AGGRFIELD('"+qry_id+"','"+row_col[0]+"') from dual";
				newExecuteQuery("add_aggrfield","","jsplib/exeLoadData.jsp","n","MAN",'master',extra_colcond);
				//alert("extra_colcond "+getResultData);
				
				if(getResultData == 'Y')
				{
					header = header + "AGGR Summary" + ",";
					align = align + "right" + ",";
					width = width + "100" + ",";
					types = types + "ro" + ",";
					col_sort = col_sort + "str" + ",";	
				}
				
				var getcol_title = "select get_tablecolumntitle('"+row_col[0]+"','"+table_code+"') from dual";
				newExecuteQuery("getcol_title","","jsplib/exeLoadData.jsp","n","MAN",'master',getcol_title);
				//alert("getcol_title "+getResultData);
				var col_title = getResultData.split(".");
				var col_align = row_col[1];
				var col_width = row_col[2];
				
				if(col_align == "")
				{
					col_align = "left";
				}
				else
				{
					if(col_align == "C")
					{
						col_align = "center";
					}
					if(col_align == 'L')
					{
						col_align = "left";
					}
					if(col_align == 'R')
					{
						col_align = "right";
					}
				}
				
				if(col_width == "")
				{
					col_width = "150";	
				}
				
				//adds to the actual fields
				if(i == rows.length-2)
				{
					header = header + col_title[1];
					align = align + col_align;
					width = width + col_width;
					types = types + "ro";
					col_sort = col_sort + "str";
				}
				else
				{
					header = header + col_title[1] + ",";
					align = align + col_align + ",";
					width = width + col_width + ",";
					types = types + "ro" + ",";
					col_sort = col_sort + "str" + ",";
				}
				
			}
			//alert("header "+header);
			//alert("width "+width);
			//alert("align "+align);
			//alert("types "+types);
			//alert("col_sort "+col_sort);
			
			//initializes the grid
			mygrid = new dhtmlXGridObject('cour');
			mygrid.setHeader(header); 
			mygrid.setInitWidths(width);          //the widths of columns  
			mygrid.setColAlign(align);       //the alignment of columns   
			mygrid.setColTypes(types);                //the types of columns  
			mygrid.setColSorting(col_sort);
			mygrid.init();      //finishes initialization and renders the grid on the page 
			
			newExecuteQuery("cour",'nill',"jsplib/exeLoadData.jsp","n","MAN",'detail',final_query);
			//alert(getResultData);
			//mygrid.setSkin("dhx_skyblue");//set grid skin
			if(getResultData=='')
			{
				alert("No Data For This Query");
			}
			else
			{
				mygrid.loadXML('../../config/tempxml/'+getResultData);//load data
				gridObject=mygrid;
			}
			
			/*
			//selectqueryfielddata();
			var len=Number(final_query.length);
			//alert("len "+len);
			var endpos = final_query.indexOf("FROM");
			//alert(endpos);
			var res = final_query.substring(7, endpos-1);
			//alert("res "+res);
			var ttl= res.split(",");
			//alert(ttl.length);
			
			var cltypestr="";
			var widthstr="";
			var alignstr="";
			var dttypstry="";
			mygrid = new dhtmlXGridObject('cour');
			for (i = 0; i < ttl.length; i++)
			{
				cltypestr=cltypestr+"ro,";
				widthstr=widthstr+"100,";
				alignstr=alignstr+"left,";
				dttypstry=dttypstry+"varchar2,";
			}
			var rostr=cltypestr.substring(0, cltypestr.length-1);
			//alert(rostr);
			var wdstr=widthstr.substring(0, widthstr.length-1);
			var alstr=alignstr.substring(0, alignstr.length-1);
			var dtstr=dttypstry.substring(0, dttypstry.length-1);
		
			//alert(rostr);
			//mygrid.setImagePath("./codebase/imgs/");//path to images required by grid
			//alert(res);
			var myarray = res.split(',');
			var sdf="";
			for(var i = 0; i < myarray.length; i++)
			{
				//alert(myarray[i]);
				var qr="select column_name from qurybuilddeftlr where column_code='"+myarray[i]+"'";
				newExecuteQuery("defrepqrymaphdr","","jsplib/exeLoadData.jsp","n","MAN",'master',qr);
				
				sdf=sdf+","+getResultData;
			}
			//alert(sdf);
			var coname=sdf.substring(1, sdf.length);
			//alert(coname);
			mygrid.setHeader(coname);//set column names
			mygrid.setInitWidths(wdstr);//set column width in px
			mygrid.setColAlign(alstr);//set column values align
			mygrid.setColTypes(rostr);//set column types
			mygrid.setColSorting(dtstr);//set sorting
			mygrid.init();//initialize grid
			//alert(final_query);
			newExecuteQuery("cour",'nill',"jsplib/exeLoadData.jsp","n","MAN",'detail',final_query);
			// alert(getResultData);
			//mygrid.setSkin("dhx_skyblue");//set grid skin
			if(getResultData=='')
			{
				alert("No Data For This Query");
			}
			else
			{
				mygrid.loadXML('../../config/tempxml/'+getResultData);//load data
				gridObject=mygrid;
			}
			document.getElementById("Run_Report_Pdf").style.display='';
			document.getElementById("Run_Report_Excel").style.display='';
			
		}
	}
	else
	{
		alert("Procedure Generates Error");
	}	
}
*/