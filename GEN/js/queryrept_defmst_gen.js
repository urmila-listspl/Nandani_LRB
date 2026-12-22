// JavaScript Document
var FormObj = "";
var queryrept_grdcltl2_gen="";
var query_linkquery="";
var XmlFile = "";
var dictFile = "";	
var BeanArray = "";
var GridBean = "";
var LabelBean = "";
var validFlag=0;
var fldobj="";
var curobj="";
var valStr="";
var valueStr1="";
var valueStr2="";
var valueStr3="";
var getResultData="";
var fl=0;
var val="";
var val1="";
var val2="";
var val3="";
var val4="";
var orgidFlag=0;
var exeQryFlag=0;
var fldQryFlag=0;
var oldorgid="";
var retstr="";
var dateflag=0;
var copyFlg=0;
var id2="";
var title="";
var filename ="";
var moduleName="";
var flag = 0;
var gridObj="";
var defOrg ="";
function doOnLoad()
{
		doOnLoad_queryrept_prmtl1_gen();
		GridBean = "";						// grid ids & grid lables|fields	
		 flag = 0;
		 defOrg ="";
		BeanArray = "";						// complete table, fields, properties
		LabelBean = ""						// form lable of the lablesfields
		FormObj = "";
		XmlFile = "" ;
		dictFile  ="";
		validFlag=0;
		fldobj="";
		curobj="";
		valStr="";
		valueStr1="";
		valueStr2="";
		valueStr3="";
		filename ="";
		exeQryFlag=0;
		fldQryFlag=0;
		orgidFlag=0;
		copyFlg=0;
		fl=0;
		vall="";
		val2="";
		val3="";
		val4="";
		getResultData="";
		retstr="";
		dateflag=0;
		id2="";
        title="";
		gridObj="";
		queryrept_grdcltl2_gen="";
		query_linkquery="";
		FormObj = document.getElementById('queryrept_defmst_gen_frm');					
		XmlFile = "../../config/GEN/queryrept_defmst_gen_frm.xml";
		//alert("ggg  "+ XmlFile);
		dictFile = "../../config/english_DICT.xml";	
		BeanArray = createIncludeJspBean("",XmlFile,"T");
		GridBean = createIncludeJspBean("",XmlFile,"G");
		LabelBean = createIncludeJspBean(dictFile,XmlFile,"L");
		queryrept_grdcltl2_gen = new dhtmlXGridObject('queryrept_grdcltl2_gen');
		queryrept_grdcltl2_gen.setImagePath("../../jslib/dhtmlxSuite_v412_pro/codebase/imgs/");
		queryrept_grdcltl2_gen.setHeader(GridBean["0*0"]);
        queryrept_grdcltl2_gen.setInitWidths("0,0,100,100,100,100,100,100,0,150,0,145,0,0");
		queryrept_grdcltl2_gen.setColAlign("left,left,right,left,left,right,left,left,left,left,left,left,left,left");//5 6 8 9
		queryrept_grdcltl2_gen.setColTypes("ro,ro,ed,ed,ed,ed,coro,coro,ed,ed,coro,ed,ro,ro");
//		queryrept_grdcltl2_gen.setOnEditCellHandler(doOnCellEdit);
//		queryrept_grdcltl2_gen.setOnEditCellHandler(doOnRowSelected);
		queryrept_grdcltl2_gen.attachEvent("onEditCell",doOnCellEdit);
		queryrept_grdcltl2_gen.attachEvent("onRowSelect",doOnRowSelected);
		queryrept_grdcltl2_gen.setSkin("dhx_skyblue");

		queryrept_grdcltl2_gen.init();
		queryrept_grdcltl2_gen.enableSmartRendering(true,10);
		
		query_linkquery = new dhtmlXGridObject('query_linkquery');
		query_linkquery.setImagePath("../../jslib/dhtmlxSuite_v412_pro/codebase/imgs/");
		query_linkquery.setHeader(GridBean["1*1"]);
        query_linkquery.setInitWidths("0,0,100,300,100,100,300,0,0");
		query_linkquery.setColAlign("left,left,left,left,left,left,left,left,left");//5 6 8 9
		query_linkquery.setColTypes("ro,ro,ed,ed,ed,ed,ed,ro,ro");
		//query_linkquery.setOnEditCellHandler(doOnCellEdit);
		//query_linkquery.setOnEditCellHandler(doOnRowSelected);
		query_linkquery.attachEvent("onEditCell",doOnCellEdit);
		query_linkquery.attachEvent("onRowSelect",doOnRowSelected);
		query_linkquery.setSkin("dhx_skyblue");

		query_linkquery.init();
		query_linkquery.enableSmartRendering(true,10);
		
		var combobox=queryrept_grdcltl2_gen.getCombo(6);  
		combobox.put("L","Left");
		combobox.put("R","Right");
		combobox.put("C","Center");
		
		var combobox=queryrept_grdcltl2_gen.getCombo(7); //6
		combobox.put("varchar2","Varchar2");
		combobox.put("number","Number");
		combobox.put("date","Date");
		combobox.put("real","Real");
				
		/*var combobox=queryrept_grdcltl2_gen.getCombo(9);
		combobox.put("Y","Yes");
		combobox.put("N","No");*/
		
		var combobox=queryrept_grdcltl2_gen.getCombo(10);
		combobox.put("S","Sum");
		combobox.put("A","Avg");
		combobox.put("C","Count");
		combobox.put("M","Min");
		combobox.put("X","Max");
		combobox.put("N","None");

		setFormTitle("Build Report Using Sql Query");
		create_hidden_fields(XmlFile);
		copyFromValueHeader(BeanArray[0]);
		gridButtonVisible(true);
	//document.forms[0].Run_Report.style.display = 'none';
	//document.forms[0].Material_Movements.style.display = 'none'; 
	//document.forms[0].Show_Tree.style.display = 'none';
	//document.forms[0].Insert_Before.style.display = 'none';
	
       
	 	//gridButtonVisible(false);
		fldobj=document.getElementById("qrdf_prgid");
		fldobj.focus();
		document.getElementById('qrpm_qryorrpt').value='Q';
		
		//alert(document.getElementById('qrpm_qryorrpt').value+" "+document.getElementById('module_name').value);
}

function callValidate(Ctrl)
	{
			fldobj=Ctrl;
		    validFlag=0;
			valid=validate(Ctrl.id,Ctrl.value);
			moduleName = document.getElementById("module_name").value;
			if(!valid)
			{
				validFlag=1;
				Ctrl.focus();
			}
			else if(Ctrl.id == 'qrdf_module' && Ctrl.value!="" && validFlag==0)
			{
				var string1 = trim(Ctrl.value);
				executeQuery(string1,BeanArray[0],"qrdf_module","jsplib//loadData.jsp","n","GEN");
				if(getResultData != "")
				{
				 document.getElementById("qrdf_descm").value=getResultData;
				}
			}
			else if(Ctrl.id == 'qrdf_prgid' && Ctrl.value!="" && validFlag==0 && exeQryFlag != 1)
			{   
			   var qval=document.getElementById("qrdf_prgid").value;
			   var acorgchartfile = qval+".xml";//baseurl.substring(0,baseurl.indexOf("ERP")+3);
			   valStr="";
				document.getElementById("qrdf_filename").value=acorgchartfile;
				document.getElementById('qrpm_prgid').value=Ctrl.value;
				valStr=document.getElementById('qrdf_prgid').value;
				id2 = valStr;
				//  qrdf_prgid=%1  and qrdf_module =%2 and mpg_desc in (select mpg_desc from module_prm_gen where mpg_code =%2 )</query>
			      valStr = valStr+"~"+moduleName;
				   flag = 1;
				executeQuery(valStr+"~"+moduleName,BeanArray[0],'nill',"jsplib//loadData.jsp","n","GEN");
				 flag = 0;
				if(getResultData!="")
				{
					exeQryFlag=1;
					//valStr = valStr+"~"+moduleName;
					
					var qorrept = document.getElementById("qrpm_qryorrpt").value;
					// qrpm_prgid=%1 and qrpm_qryorrpt=%2 and qrpm_module = %3 
					executeQuery(valStr,'queryrept_grdcltl2_gen','nill',"jsplib//loadData.jsp","n","GEN");
					valStr="";
					valStr = document.getElementById('qrdf_prgid').value+"~"+qorrept+"~"+moduleName;
					//alert("valStr while Sending1 again =>"+valStr);
					executeQuery(valStr,'queryrept_prmtl1_gen','nill',"jsplib//loadData.jsp","n","GEN");
					valStr = document.getElementById('qrdf_prgid').value+"~"+moduleName;
					executeQuery(valStr,'query_linkquery_gen','nill',"jsplib//loadData.jsp","n","GEN");
					document.getElementById("qrdf_prgid").disabled=true;
					//document.getElementById("qrdf_qrytoexecute").disabled=true;
				}
			}
			else if(Ctrl.id == 'qrdf_qrytoexecute' && Ctrl.value!="" && validFlag==0)
			{
				var string1 = trim(Ctrl.value);
				 var rest = replacestr(string1,'+','||');
				 Ctrl.value=rest;
			}
			
			var v1=document.getElementById("qrdf_prgid").value;
			var v2=document.getElementById("qrdf_desc").value;
			
	}
	function getfocus(curobj)
	{
		window.status="curobj.id: "+curobj.id+" fldobj.id: "+fldobj.id+" validFlag: "+validFlag;
			if((curobj.id!=fldobj.id) && validFlag==1 )
			{
				validFieldFlag=1;
				fldobj.focus();
			}
			else
			{
				validFieldFlag=0;
			}
}
function execute(res)
{
	//alert("res =>"  +res);
			var xmlnm=trim(res)+"#";
			var xmlnm = xmlnm.split("#");
			getResultData=xmlnm[1];
			//ert("res  "+res);
			if ((res.toUpperCase()).indexOf("EXCEPTION")!=-1 )
			{
					getResultData="";
					if( flag !=1)
					{
						showAlert("3006^","","",1);
						validFlag=1;
						validFieldFlag=1;
						fldobj.focus();
					}
						//return false;
			}
			if (xmlnm[1].indexOf(bean[0])!= -1)	
		    {
				SetVal(FormObj,xmlnm[1],null);
			}
			else if (xmlnm[1].indexOf('queryrept_prmtl1_gen')!= -1)	
		    {
				SetVal(FormObj,xmlnm[1],queryrept_prmtl1_gen);
			}
			else if (xmlnm[1].indexOf('queryrept_grdcltl2_gen')!= -1)	
		    {
				SetVal(FormObj,xmlnm[1],queryrept_grdcltl2_gen);
			}
			else if (xmlnm[1].indexOf('query_linkquery_gen')!= -1)	
		    {
				SetVal(FormObj,xmlnm[1],query_linkquery);
			}
}
function extra_cell_validation(gridobj,rowno,colno,colnm,colval)
{
  if (colnm=="qrgc_colnm" && colval !="")
   { 
		 return true;
   }
  if (colno==getColumnNo(gridobj,"qrgc_coldispseq") && colval !="")
  {
    //  alert("1");
	  var rowId = rowno;
	  var module = document.getElementById("qrdf_module").value;
	  var user = document.getElementById("qrdf_entryby").value;
	//  alert("data " +user+" "+module);
	  if(module == 'MIM')
	  {
	   executeQuery(user,BeanArray[1],'qrgc_coldispseq',"jsplib//loadData.jsp","n","GEN"); 
	   defOrg =getResultData;
	   setDefOrg(defOrg);
	  }
 
}


	if(gridobj==queryrept_prmtl1_gen)
	{
		extra_cell_validation_queryrept_prmtl1_gen(gridobj,rowno,colno,colnm,colval);
	}
	
	
	
	return true;
}
function extra_cell_validation_insave(gridobj,rowno,colno,colnm,colval)
{
	if  (extra_cell_validation(gridobj,rowno,colno,colnm,colval))
		return true;
	else
		return false;
}
function myKeyListener(ev,ky)
{
	var valStr="";
	try
	{
		 valStr=document.getElementById('module_name').value;
		//var val = document.getElementById(ev).value;
	}
	catch(e)
	{
		   //  valStr=document.getElementById('qrdf_module');
                var noofrow=queryrept_grdcltl2_gen.getRowsNum();
				var noofcol=queryrept_grdcltl2_gen.getColumnCount();
				if(ky=='TAB')
					{
						if(queryrept_grdcltl2_gen.getHeaderCol(queryrept_grdcltl2_gen.getColumnCount()-1)=="queryrept_grdcltl2_gen")
						{
							//(noofcol-7) here 7 coz 2 vales r gridname,tablename (frm xml gridcol n gridlables )
							if((queryrept_grdcltl2_gen.getSelectedCellIndex()== (noofcol-2)) && (queryrept_grdcltl2_gen.getRowIndex(queryrept_grdcltl2_gen.getSelectedId())==(noofrow-1))) 
							{
								addOneRow(queryrept_grdcltl2_gen,"","I");
								copyFromValueAtAddRow(queryrept_grdcltl2_gen);
								//queryrept_grdcltl2_gen.selectCell(1,0,false,false,true);
							}
							 	
						}
						
					}
	        }
	 
			return valStr;
}
  function save_n_close()
   {
			if(common_save())
			{
				var retobj = new Object();
				retobj.retstr = valStr;
				window.returnValue = retobj;
				new_url = baseurl.substring(0,baseurl.indexOf(projectName)+projectNameLength);
				location.replace(new_url+"/menu/"+moduleName.toLowerCase()+"_menu.html");
			}
}//method
function common_save()
{
	var j;
				var validformflag=0;
				var noOfFld=0;
				while(BeanArray[''+"0"+'*'+noOfFld])
				{
					noOfFld=noOfFld+1;
				}
				for(j=0;j<noOfFld;j++)
				{	
						validFlag=0;
						var ob=document.getElementById(BeanArray[''+0+'*'+j]);
							if(validFlag!=0)
							{
								ob.focus();
								validformflag=1;
								break;
							}//if
			   }//for
				if(validformflag==0)
				{
					var sv_flg1=true;
					/*if (queryrept_grdcltl2_gen.getRowsNum()>0)
					sv_flg1 = total_grid_validate(queryrept_grdcltl2_gen,GridBean["0"+"*"+"0"+"*"+"0"]);
					if(sv_flg1)
					{
						if (query_linkquery.getRowsNum()>0)
						sv_flg1 = total_grid_validate(query_linkquery,GridBean["1"+"*"+"1"+"*"+"1"]);
					} **********/
					if(sv_flg1)
					{
							if(showAlert("1501^","","",2))
							{
							     document.getElementById("qrdf_entrystatus").value ='A';
								generate_grid_data(queryrept_prmtl1_gen);
								generate_grid_data(queryrept_grdcltl2_gen);
								generate_grid_data(query_linkquery);
								enableAll(FormObj);	
								var saveWith=document.getElementById("qrdf_prgid").value
								showAlert("1502^",saveWith,"",1);
							}//if2
							else
							return false;
					}//if1   
					else
					return false;
				}
				return true;
}
function save_fun()
{
				if(common_save())
				{   
					generateQry(document.getElementById("qrdf_prgid").value,'Q','jsplib//loadQuery.jsp',document.getElementById("module_name").value)
					location.replace("queryrept_defmst_gen_frm.jsp?module="+document.getElementById("module_name").value);
				}
}//method

function AddRow2_queryrept_defmst_gen()
{
//	alert("1 Num " +queryrept_grdcltl2_gen.getRowsNum());
				if (queryrept_grdcltl2_gen.getRowsNum() >=0 /*&& getResultData=="" */)
				{
					addOneRow(queryrept_grdcltl2_gen,"","I");
					copyFromValueAtAddRow(queryrept_grdcltl2_gen);
					queryrept_grdcltl2_gen.selectCell(0,0,false,false,true);
				}
				else
				{
					document.getElementById("savenclose").focus();
				}
}
function AddRow3_queryrept_defmst_gen()
{
	if (query_linkquery.getRowsNum() >=0 /*&& getResultData=="" */)
	{
		addOneRow(query_linkquery,"","I");
		copyFromValueAtAddRow(query_linkquery);
		query_linkquery.selectCell(0,0,false,false,true);
	}
	else
	{
		document.getElementById("savenclose").focus();
	}
}
function preValidation(gridobj,rowno,colno,colnm,colval)
{
	// if(gridobj.getHeaderCol(gridobj.getColumnCount()-1)=="queryrept_prmtl1_gen") //qlnq_qryseq
	 if (colnm=="qrgc_colnm" && colval !="")
      { 
		 return false;
	  }
		if (colnm=='qrpm_fieldqry')
		{
		   return false;
		 }
		 if(gridobj == query_linkquery )
		{	    if (colnm== "qlnq_selectquery")
				{
					return false;
				}
		}
	    else if(gridobj==queryrept_prmtl1_gen)
		{
			preValidation_queryrept_prmtl1_gen(gridobj,rowno,colno,colnm,colval);
			
		}
// if(gridobj.getHeaderCol(gridobj.getColumnCount()-1)=="queryrept_grdcltl2_gen")
	 else if(gridobj==queryrept_grdcltl2_gen)
		{
			   if(colno==getColumnNo(gridobj,"qrgc_colid") && colval=="" && rowno==gridobj.getRowsNum() && rowno !=1)//5
				{ 
						 if(showAlert("3502^","","",2))
						  {
							  gridobj.deleteSelectedItem();	
							 document.getElementById("Save").focus();
						  }
				}
				else
				{
					return true;
				}
		}
		return true;
}
function doOnRowSelected(id)
{
	gridobj = this;
	return true;
}
function call_qryfn()
{
	generateQry('Q1','jsplib//loadQuery.jsp',document.getElementById("module_name").value)
}

function copy_other_query_fun()
{ 
			
		try
		  {
			
				var jspFileName=baseurl.substring(0,baseurl.indexOf("CRM")+3)+"/GEN/jspservlet/CopyOtherQryfrm.jsp";
				var copyDataArray = new Object();
				copyDataArray.ValueStr = frm;
				var retval = window.showModalDialog(jspFileName,copyDataArray,"dialogHeight:15; dialogWidth: 40; dialogTop: 200; dialogLeft: 180; edge: Sunken; center: Yes; resizable: No; status: No; scroll:Yes;");
				//alert("1");
				//alert("retval =    2  "+retval.retstr); 
		        var title = document.getElementById("qrdf_desc").value; 
				 var filename = document.getElementById("qrdf_filename").value;
			   //filename =document.getElementById("report_desc").value;
			   				//alert("2" + retval.retstr);
				var retvalstr = null;
				if(retval != null)			
				{
					
					retvalstr = retval.retstr;
					//alert("retvalstr  BFOR "+retvalstr);
					var retvalstr1=retvalstr.replace('Q~','');
					//alert("retvalstr1  BFOR "+retvalstr1);
				     executeQuery(retvalstr1,BeanArray[0],'nill',"jsplib//loadData.jsp","n","GEN");
					 //alert("getResultData AFTER "+ getResultData);
					if(getResultData!="")
					{
						executeQuery(retvalstr,'queryrept_prmtl1_gen','nill',"jsplib//loadData.jsp","n","GEN");
//						alert("getResultData  O"+ getResultData); 
						executeQuery(retvalstr1,'queryrept_grdcltl2_gen','nill',"jsplib//loadData.jsp","n","GEN");
						document.getElementById("qrdf_desc").disabled=true;
						document.getElementById("qrdf_desc").value =title;
						document.getElementById("qrdf_filename").value = filename ;
						
						document.getElementById("qrdf_prgid").value = id2;
						document.getElementById("qrdf_desc").value =title;
						document.getElementById("qrdf_filename").value = filename ;
						//document.getElementById("qrdf_qrytoexecute").disabled=true;
					}
					 showAlert("7004^","","",1);
					   for(var i=0;i<queryrept_grdcltl2_gen.getRowsNum();i++)
						{
							 queryrept_grdcltl2_gen.cells(queryrept_grdcltl2_gen.getRowId(i),1).setValue(id2);
							 queryrept_grdcltl2_gen.cells(queryrept_grdcltl2_gen.getRowId(i),queryrept_grdcltl2_gen.getColumnCount()-1).setValue(0);
						}
									//alert("pr,m "+queryrept_prmtl1_gen.getColumnCount());
					   for(var i=0;i<queryrept_prmtl1_gen.getRowsNum();i++)
						{
							 queryrept_prmtl1_gen.cells(queryrept_prmtl1_gen.getRowId(i),1).setValue(id2);
							 queryrept_prmtl1_gen.cells(queryrept_prmtl1_gen.getRowId(i),queryrept_prmtl1_gen.getColumnCount()-1).setValue(0);				 
							 //alert("  "+queryrept_grdcltl2_gen.cells(queryrept_grdcltl2_gen.getRowId(i),0).getValue());
						}	
				}
		  
		  }//try
		     catch(e)
			{
				//alert(" Exception   "+e );
			}
	//}
}
