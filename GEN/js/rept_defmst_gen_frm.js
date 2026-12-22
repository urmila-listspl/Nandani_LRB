var FormObj = "";
var exeQryFlag=0;
var XmlFile = "";
var FormXml="";
var dictFile = "";	
var BeanArray = "";
var GridBean = "";
var LabelBean = "";
var FormObj ="";
var validFlag=0;   
var fldobj="";
var curobj="";
var valueStr="";
var getResultData="";
var dateIs ="";
var flagOrg=0;
var flagRateDate=0;
var gridObj="";
var rept_query_gen="";
var rept_bandmst_gen="";
var rept_column_gen="";
var tableLevel1=0;
var saveFlagExe =0;
var copyFlg=0;
var id ="";
var desc = "";
var tempFlag =0;
// JavaScript Document
alert(1);
function doOnLoad()
{
	doOnLoad_queryrept_prmtl1_gen();
	GridBean = "";			// grid ids & grid lables|fields	
	id ="";
	desc = "";
   rept_query_gen="";
   rept_bandmst_gen="";
   rept_column_gen="";
	exeQryFlag=0;
	BeanArray = "";						// complete table, fields, properties
	LabelBean = ""						// form lable of the lablesfields
	FormObj = "";
	XmlFile = "" ;
	dictFile  ="";
	validFlag=0;
	fldobj="";
	curobj="";
	valueStr="";
	Flag=0;
	getResultData="";
	copyFlg=0;
	var flagOrg=0;
	 tempFlag =0;
	//alert("1");
	FormObj = document.getElementById('rept_defmst_gen_frm');						
    // to set the form object to call set val
	XmlFile = "../../config/GEN/rept_defmst_gen_frm.xml";
	//alert(XmlFile);
	dictFile = "../../config/english_DICT.xml";	
	/*BeanArray = createFormBean("",XmlFile,"T");
	GridBean = createFormBean("",XmlFile,"G");
	LabelBean = createFormBean(dictFile,XmlFile,"L");*/
	BeanArray = createIncludeJspBean("",XmlFile,"T");
	GridBean = createIncludeJspBean("",XmlFile,"G");
	LabelBean = createIncludeJspBean(dictFile,XmlFile,"L");
    rept_query_gen =  new dhtmlXGridObject('rept_query_gen');
	
	rept_query_gen.setImagePath("../../images/");
	rept_query_gen.setHeader(GridBean["0*0"]);
  // KEEP	rept_query_gen.setInitWidths("0,100,250,250,250,200,0,0"); 
  alert(1);
	rept_query_gen.setInitWidths("70,70,100,200,275,270,255,0,0"); 
	rept_query_gen.setColAlign("left,left,left,left,left,left,left,left,left"); 
  	rept_query_gen.setColTypes("ro,ro,ed,ed,ed,ed,ed,ro,ro");	
//	rept_query_gen.setOnEditCellHandler(doOnCellEdit);
//	rept_query_gen.setOnRowSelectHandler(doOnRowSelected);
	rept_query_gen.attachEvent("onEditCell",doOnCellEdit);
	rept_query_gen.attachEvent("onRowSelect",doOnRowSelected);
	rept_query_gen.setSkin("dhx_skyblue");
	rept_query_gen.init();

	rept_bandmst_gen = new dhtmlXGridObject('rept_bandmst_gen');  
	rept_bandmst_gen.setImagePath("../../images/");
	rept_bandmst_gen.setHeader(GridBean["1*1"]);
	rept_bandmst_gen.setInitWidths("70,0,100,200,100,100,100,0,0"); 
	rept_bandmst_gen.setColAlign("left,left,left,left,right,left,right,left,left"); 
  	rept_bandmst_gen.setColTypes("ro,ro,ro,ed,ed,coro,ed,ro,ro");	
	combobox=rept_bandmst_gen.getCombo(5);
	combobox.put("Y","Yes");
	combobox.put("N","No");
//    rept_bandmst_gen.setOnEditCellHandler(doOnCellEdit);
//	rept_bandmst_gen.setOnRowSelectHandler(doOnRowSelected);
	rept_bandmst_gen.attachEvent("onEditCell",doOnCellEdit);
	rept_bandmst_gen.attachEvent("onRowSelect",doOnRowSelected);
	rept_bandmst_gen.setSkin("dhx_skyblue");
	rept_bandmst_gen.init();
	
	rept_column_gen = new dhtmlXGridObject('rept_column_gen');
	rept_column_gen.setImagePath("../../images/");
	rept_column_gen.setHeader(GridBean["2*2"]);  
    rept_column_gen.setInitWidths("0,0,120,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,0,0,100,0,0,0"); 
//KEEP add som	rept_column_gen.setInitWidths("0,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,0,0"); 
	rept_column_gen.setColAlign("left,left,left,left,left,left,left,right,right,right,left,left,left,left,left,left,left,left,right,right,left,left,left,left"); 
  	rept_column_gen.setColTypes("ro,ro,ed,ed,ed,coro,coro,ed,ed,ed,coro,coro,coro,coro,coro,coro,coro,coro,ed,ed,coro,ro,ro,ro");	
     //6 la datatype 
	var combobox=rept_column_gen.getCombo(5); //4
	combobox.put("number","Number");
	combobox.put("varchar","Varchar");
   	combobox.put("date","Date"); 
   	combobox.put("real","real"); 

 	combobox=rept_column_gen.getCombo(6); //5
	combobox.put("Left","Left");
	combobox.put("Right","Right");
	combobox.put("Center","Center");

	combobox=rept_column_gen.getCombo(10); //11
	combobox.put("Y","Yes");
	combobox.put("N","No");

	combobox=rept_column_gen.getCombo(11); //12
	combobox.put("Y","Yes");
	combobox.put("N","No");

	combobox=rept_column_gen.getCombo(12); //13
	combobox.put("Y","Yes");
	combobox.put("N","No");

	combobox=rept_column_gen.getCombo(13); //14
	combobox.put("Y","Yes");
	combobox.put("N","No");

	combobox=rept_column_gen.getCombo(14);//15
	combobox.put("Y","Yes");
	combobox.put("N","No");

	combobox=rept_column_gen.getCombo(15); //16
	combobox.put("Y","Yes");
	combobox.put("N","No");

	combobox=rept_column_gen.getCombo(16);//17
	combobox.put("Y","Yes");
	combobox.put("N","No");

	combobox=rept_column_gen.getCombo(17); //17
	combobox.put("Y","Yes");
	combobox.put("N","No");

	combobox=rept_column_gen.getCombo(20); //20 21
	combobox.put("Highest","Highest");
	combobox.put("Lowest","Lowest");
	combobox.put("Sum","Sum");
	combobox.put("Count","Count");
	combobox.put("Average","Average");
	combobox.put("Nothing","Nothing");
	combobox.put(" "," ");
//	rept_column_gen.setOnEditCellHandler(doOnCellEdit);
//	rept_column_gen.setOnRowSelectHandler(doOnRowSelected);
	rept_column_gen.attachEvent("onEditCell",doOnCellEdit);
	rept_column_gen.attachEvent("onRowSelect",doOnRowSelected);
	rept_column_gen.setSkin("dhx_skyblue");

	rept_column_gen.init();
	
	copyFromValueHeader(BeanArray[0]);

	create_hidden_fields(XmlFile);
     setFormTitle("Report Definer");
 	gridButtonVisible(true);
	//document.forms[0].Run_Report.style.display = 'none';
	//document.forms[0].Material_Movements.style.display = 'none'; 
	//document.forms[0].Show_Tree.style.display = 'none';
	//document.forms[0].Insert_Before.style.display = 'none';
    fldobj=document.getElementById("rdf_reportcode");
	fldobj.focus();
	document.getElementById('rdf_module').value=document.getElementById('module_name').value;
	document.getElementById('qrpm_qryorrpt').value='R';
}
function myKeyListener(ev,ky)
{
	valStr="";
    try 
	{
		//var a=document.getElementById(ev);
		valStr = document.getElementById('module_name').value;
	
	} 
   catch(e)
   {
	  if(gridObj!="")
	  {
		  valStr="";
		  if(gridObj.getSelectedCellIndex()==getColumnNo(gridObj,"rqg_id"))
		  {
			//valStr=gridObj.cells(gridObj.getSelectedId(),getColumnNo(gridObj,"rqg_reportcode")).getValue();
  		  }
	}//if
    	return valStr;
	}//catchjrtytryu
		return valStr;
}
function callValidate(Ctrl)
{
	fldobj=Ctrl;
	validFlag=0;
	trimval=trim(Ctrl.value);
	valid=validate(Ctrl.id,Ctrl.value);
	var module=document.getElementById('module_name').value;
	//this valid tails wheather correct input according to XML
	if(!valid)
	{  
			validFlag=1;
			validFieldFlag=1;
			fldobj.focus();
			return ;
	}
	// If you want to do any other explicit validation then do it here
	if(Ctrl.id == 'rdf_module' && Ctrl.value!="" &&  exeQryFlag!=1)
	{
		valStr=document.getElementById('rdf_module').value;
		executeQuery(valStr,BeanArray[0],"rdf_module","jsplib_fin//loadData.jsp","n","GEN");	
		document.getElementById('rdf_desc1').value =getResultData;
	}
	if(Ctrl.id == 'rdf_reportcode' && Ctrl.value!="" &&  exeQryFlag!=1)
	{
		document.getElementById('qrpm_prgid').value=Ctrl.value;
		var valStr="";
		valStr = document.getElementById('rdf_reportcode').value+"~"+module;
		id = valStr;
		tableLevel1=1;
		executeQuery(valStr,BeanArray[0],"rdf_reportcode","jsplib_fin//loadData.jsp","n","GEN");
		if (getResultData != "")
		{
			document.getElementById("rdf_desc").value =getResultData;
			//alert("Taken "+document.getElementById('rdf_desc').value);
			//document.getElementById('rdf_desc').disabled = true;
     	}
				executeQuery(valStr,BeanArray[0],"nill","jsplib_fin//loadData.jsp","n","GEN");
		if (getResultData=="")
		{
			if (saveFlagExe==0)
			{
				executeQuery(valStr,"rept_perdefineband_gen","nill","jsplib_fin//loadData.jsp","n","GEN");
				saveFlagExe=1;
			}
		}
		else
		{
			valStr = document.getElementById('rdf_reportcode').value; 
			executeQuery(valStr+"~"+document.getElementById('qrpm_qryorrpt').value+"~"+module,'queryrept_prmtl1_gen','nill',"jsplib_fin//loadData.jsp","n","GEN");
			valStr = document.getElementById('rdf_reportcode').value+"~"+module;
			executeQuery(valStr,BeanArray[1],"nill","jsplib_fin//loadData.jsp","n","GEN");
			executeQuery(valStr,BeanArray[2],"nill","jsplib_fin//loadData.jsp","n","GEN");
			executeQuery(valStr,BeanArray[3],"nill","jsplib_fin//loadData.jsp","n","GEN");
		}
		if(document.getElementById('rdf_title').value == "")
		  {
			document.getElementById('rdf_title').focus();
	      }
		document.getElementById('qrpm_prgid').disabled=true;
		tableLevel1=0;
	}//if
	else if(Ctrl.id == 'rdf_paperstyle' && Ctrl.value!="" )
	{

		var style = document.getElementById("rdf_paperstyle").value;
		var psize = document.getElementById("rdf_papersize").value;
		if(style == "portrait") 
		{
		    if(psize == "A4")
			{
			 document.getElementById("rdf_paperwidth").value=595;
			 document.getElementById("rdf_paperheight").value=842;
			 document.getElementById("rdf_paperwidth").readOnly=true;
			 document.getElementById("rdf_paperheight").readOnly=true;
			 document.getElementById("rdf_reportviewer").focus();
			}
			else if(psize == "Letter")
			{

			  document.getElementById("rdf_paperwidth").value=612;
    		  document.getElementById("rdf_paperheight").value=792;
  			 document.getElementById("rdf_paperwidth").readOnly=true;
		    	document.getElementById("rdf_paperheight").readOnly=true;
 			  document.getElementById("rdf_reportviewer").focus();
  			}
			else if(psize == "Legal")
			{
//				alert("style= "+style+"psize= "+psize);
			  document.getElementById("rdf_paperwidth").value=612;
			  document.getElementById("rdf_paperheight").value=1008;
			 document.getElementById("rdf_paperwidth").readOnly=true;
			 document.getElementById("rdf_paperheight").readOnly=true;
			 document.getElementById("rdf_reportviewer").focus();  
			}
			else if(psize == "Ledger")
			{
//				alert("style= "+style+"psize= "+psize);
			  document.getElementById("rdf_paperwidth").value=792;
    		  document.getElementById("rdf_paperheight").value=1024;
 			 document.getElementById("rdf_paperwidth").readOnly=true;
			 document.getElementById("rdf_paperheight").readOnly=true;
              document.getElementById("rdf_reportviewer").focus();
			}
		  else if(psize == "Custom")
			{
    		  document.getElementById("rdf_paperwidth").readOnly=false;
			 document.getElementById("rdf_paperheight").readOnly=false;
		  }//else

	  }
		else //landscape
		{
			
		  if(psize == "A4")
			{
			//	alert("style= "+style+"psize= "+psize);
			 document.getElementById("rdf_paperwidth").value=842;
			 document.getElementById("rdf_paperheight").value=595;
 			 document.getElementById("rdf_paperwidth").readOnly=true;
			 document.getElementById("rdf_paperheight").readOnly=true;
             document.getElementById("rdf_reportviewer").focus();
			}
			else if(psize == "Letter")
			{
		//	  alert("style= "+style+"psize= "+psize);
		//	  alert("1");
			  document.getElementById("rdf_paperwidth").value=792;
    		  document.getElementById("rdf_paperheight").value=612;
 			  document.getElementById("rdf_paperwidth").readOnly=true;
			  document.getElementById("rdf_paperheight").readOnly=true;
              document.getElementById("rdf_reportviewer").focus();
			}
			else if(psize == "Legal")
			{
			  document.getElementById("rdf_paperwidth").value=1008;
    		  document.getElementById("rdf_paperheight").value=612;
    		  document.getElementById("rdf_paperwidth").readOnly=true;
		      document.getElementById("rdf_paperheight").readOnly=true;
              document.getElementById("rdf_reportviewer").focus();
			}
			else if(psize == "Ledger")
			{
    		  document.getElementById("rdf_paperwidth").value=1274;
    		  document.getElementById("rdf_paperheight").value=1444;
  		      document.getElementById("rdf_paperwidth").readOnly=true;
			  document.getElementById("rdf_paperheight").readOnly=true;
              document.getElementById("rdf_reportviewer").focus();
		  }//else
		  else if(psize == "Custom")
			{
    		  document.getElementById("rdf_paperwidth").readOnly=false;
			 document.getElementById("rdf_paperheight").readOnly=false;
		  }//else
		}//else
	}//id
	
			var qval=document.getElementById("rdf_reportcode").value;
		    var acorgchartfile = qval+".jrxml";//baseurl.substring(0,baseurl.indexOf("ERP")+3);
//			acorgchartfile = acorgchartfile+"/config/query/"+qval;
			if(qval!='')
			{
			  document.getElementById("rdf_filename").value=acorgchartfile;
			  document.getElementById("rdf_filename").disabled=true;
			}
} //callValidatef
 function addRowTailor(buttonName)
 {
  if(buttonName.id == "add_row_query")
  {
//	 	 alert("alert2");
	  if (rept_query_gen.getRowsNum()==0 || rept_query_gen.cells2(rept_query_gen.getRowsNum()-1,getColumnNo(rept_query_gen,"rqg_id")).getValue()!="")
		{
			//	 alert("alert3");
			addOneRow(rept_query_gen,"","I");
			copyFromValueAtAddRow(rept_query_gen);
		 //   rept_query_gen.cells(rept_query_gen.getRowId(rept_query_gen.getRowsNum()-1),getColumnNo(rept_query_gen,"srvt_srvcappl")).setValue("Y");		
		}
  }
 else if(buttonName.id == "add_row_band")
 {
	 if (rept_bandmst_gen.getRowsNum()==0 || rept_bandmst_gen.cells2(rept_bandmst_gen.getRowsNum()-1,getColumnNo(rept_bandmst_gen,"rbm_bandname")).getValue()!="")
	{
		addOneRow(rept_bandmst_gen,"","I");
		copyFromValueAtAddRow(rept_bandmst_gen);
     //   rept_query_gen.cells(rept_query_gen.getRowId(rept_query_gen.getRowsNum()-1),getColumnNo(rept_query_gen,"srvt_srvcappl")).setValue("Y");		
	}
 }
  else if(buttonName.id == "add_row_column")  //add_row_column
 {
	 if (rept_column_gen.getRowsNum()==0 || rept_column_gen.cells2(rept_column_gen.getRowsNum()-1,getColumnNo(rept_column_gen,"rcf_bandcode")).getValue()!="" )
	{
		//alert("1");
		addOneRow(rept_column_gen,"","I");
		copyFromValueAtAddRow(rept_column_gen);
		rept_column_gen.cells(rept_column_gen.getSelectedId(),getColumnNo(gridobj,"rcf_isbold")).setValue('N');
		rept_column_gen.cells(rept_column_gen.getSelectedId(),getColumnNo(gridobj,"rcf_isitalic")).setValue('N');
		rept_column_gen.cells(rept_column_gen.getSelectedId(),getColumnNo(gridobj,"rcf_isunderline")).setValue('N');
		rept_column_gen.cells(rept_column_gen.getSelectedId(),getColumnNo(gridobj,"rcf_lineaftercolumn")).setValue('N');
		rept_column_gen.cells(rept_column_gen.getSelectedId(),getColumnNo(gridobj,"rcf_multiline")).setValue('Y');
		rept_column_gen.cells(rept_column_gen.getSelectedId(),getColumnNo(gridobj,"rcf_spreptvalue")).setValue('N');
		rept_column_gen.cells(rept_column_gen.getSelectedId(),getColumnNo(gridobj,"rcf_isstretch")).setValue('Y');
		rept_column_gen.cells(rept_column_gen.getSelectedId(),getColumnNo(gridobj,"rcf_sprblankval")).setValue('Y');
		
	}
 }
 }   
 
function preValidation(gridObj,rowno,colno,colnm,colval)
{  // gridObj.cells(gridObj.getSelectedId(),getColumnNo(gridObj,"rqg_reportcode")).getValue()
 // alert(" prevalidation  "+gridObj.value + "  "+gridObj.getHeaderCol(gridobj.getColumnCount()-1));
//  gridobj.getHeaderCol(gridobj.getColumnCount()-1)=="queryrept_prmtl1_gen" rcf_titleforreport
	if(colnm=="rcf_titleforreport" && colval != "")
	{
		//alert("Get Field ");
		return false;
	}

	if(colnm=="rqg_query" && colval != "")
	{
		//alert("Get Field ");
		return false;
	}
	else if(colnm=="qrpm_fieldqry" && colval !="")
	{
		return false;
	}
	if( gridObj.getHeaderCol(gridObj.getColumnCount()-1) == "queryrept_prmtl1_gen")
	{ 
		preValidation_queryrept_prmtl1_gen(gridObj,rowno,colno,colnm,colval);
	}
	
	if(colno==1 && colval=="" && rowno==gridObj.getRowsNum() && rowno !=1)
	{
		if(showAlert("3502^","","",2))
		{
			gridObj.deleteSelectedItem();
			(document.getElementById("Save")).focus();
		}
	}
	else
	{
		return true;
	}
}

//This is 
   function extra_cell_validation(gridobj,rowno,colno,colnm,colval)
   {
	   //rcf_titleforreport
    if (colnm=="rcf_titleforreport" && colval !="")
   { 
		 return true;
   }
	
	if(gridobj.getHeaderCol(gridobj.getColumnCount()-1)=="queryrept_prmtl1_gen")
	{
		var validData=extra_cell_validation_queryrept_prmtl1_gen(gridobj,rowno,colno,colnm,colval);
		return validData;
	}
    var  dupCheckFlag = 0;
    var rowId = rowno;
    if (colno==getColumnNo(gridobj,"rqg_id") && colval !="")
   	{ 
	
		  var rowValueStr=colval+"~";	
		  var colNoStr=colno+"~";
		  var curRowNo=gridobj.getRowIndex(gridobj.getSelectedId());
		  if(duplicateChecking(gridobj,colNoStr,rowValueStr,curRowNo))
		  {
			 gridobj.selectCell(rowno,colno,false,false,true);
			 return false;
		 }
	   tableLevel1=1;
       executeQuery(colval,BeanArray[1],'rqg_id',"jsplib_fin//loadData.jsp","n","GEN");
	   tableLevel1=0;
		if (getResultData!="")
		{
			var arr=getResultData.split("~");
	    	gridobj.cells(rowId,getColumnNo(gridobj,"rqg_desc")).setValue(arr[0]);
        	gridobj.cells(rowId,getColumnNo(gridobj,"rqg_query")).setValue(arr[1]);
	    	gridobj.cells(rowId,getColumnNo(gridobj,"rqg_where")).setValue(arr[2]);
			gridobj.cells(rowId,getColumnNo(gridobj,"rqg_orderby")).setValue(arr[3]);
		}
    }
	else if(colno==getColumnNo(gridobj,"rcf_bandcode") && colval !="")
	{
      executeQuery(colval,"rept_column_gen",'rcf_bandcode',"jsplib_fin//loadData.jsp","n","GEN");
		if (getResultData=="")
		{
			return false;
		}
	}
	else if(colno==getColumnNo(gridobj,"rqg_query") && colval !="") 
	{
		return true;
	}
	return true;
}

function extra_cell_validation_insave(gridobj,rowno,colno,colnm,colval,saverowno)
{
	if (extra_cell_validation(gridobj,rowno,colno,colnm,colval))
	{
		return true;
	}
	else
	{
		return false;
	}
}

// Copy Fuction 
function copy_other_report_fun()
{ 
			
		try
		  {
			  var rcode = document.getElementById("rdf_reportcode").value;
			  var module = document.getElementById("rdf_module").value;
			  desc = document.getElementById('rdf_desc').value;//rdf_desc
			  var  title = document.getElementById('rdf_title').value; //rdf_filename
			  var  fname = document.getElementById('rdf_filename').value;
		//alert(" UPPER-: "+ desc);
			
				var jspFileName=baseurl.substring(0,baseurl.indexOf("SCHOOL")+6)+"/GEN/jspservlet/CopyOtherReportfrm.jsp";
				var copyDataArray = new Object();
				copyDataArray.ValueStr = frm;
				var retval = window.showModalDialog(jspFileName,copyDataArray,"dialogHeight:15; dialogWidth: 35; dialogTop: 200; dialogLeft: 180; edge: Sunken; center: Yes; resizable: No; status: No; scroll:Yes;");
				
			//	alert("retval=      "+retval.retstr);
		       //title = document.getElementById("qrdf_desc").value;
			   //filename =document.getElementById("qrdf_filename").value;
				var retvalstr = null;
//									alert("Comes here   "+retval.retstr);
				if(retval != null)			
				{
					retvalstr = retval.retstr;
					var data = retvalstr.split("~");
					//
					//alert("retvalstr  "+retvalstr);
					//alert("sending from Copy "+data[0]+" "+data[1]);
					tempFlag =1;
				    // executeQuery(data[0]+"~"+'R'+"~"+data[1],BeanArray[0],'nill',"jsplib//loadData.jsp","n","GEN");
					executeQuery(retvalstr,BeanArray[0],'nill',"jsplib_fin//loadData.jsp","n","GEN");
					if(getResultData!="")
					{
            		executeQuery(data[0]+"~"+'R'+"~"+data[1],'queryrept_prmtl1_gen','nill',"jsplib_fin//loadData.jsp","n","GEN");
					//qry
					//band
					//column
					executeQuery(retvalstr,BeanArray[1],"nill","jsplib_fin//loadData.jsp","n","GEN");
//					executeQuery(retvalstr,BeanArray[2],"nill","jsplib_fin//loadData.jsp","n","GEN");
					executeQuery(retvalstr,BeanArray[3],"nill","jsplib_fin//loadData.jsp","n","GEN");
                        document.getElementById("rdf_desc").disabled=true;
						//document.getElementById("rdf_desc").value =desc;
						id =id.split("~");
						document.getElementById("rdf_reportcode").value = rcode;
						document.getElementById('rdf_title').value = title; 
						 document.getElementById('rdf_filename').value = fname;
						 document.getElementById('rdf_desc').value= desc;
				
						//document.getElementById("qrdf_qrytoexecute").disabled=true;
					}
					document.getElementById("rdf_reportcode").disabled = true;
//					document.getElementById('rdf_title').value = title;
						
				}
			     if(document.getElementById('rdf_title').value == "")
		       {
			     document.getElementById('rdf_title').focus();
	           }
		   showAlert("7004^","","",1);  ///  rept_query_gen rept_bandmst_gen rept_column_gen
		   for(var i=0;i<queryrept_prmtl1_gen.getRowsNum();i++) 
			{
				 queryrept_prmtl1_gen.cells(queryrept_prmtl1_gen.getRowId(i),0).setValue(module);//rcode
				 queryrept_prmtl1_gen.cells(queryrept_prmtl1_gen.getRowId(i),1).setValue(rcode);
				 queryrept_prmtl1_gen.cells(queryrept_prmtl1_gen.getRowId(i),queryrept_prmtl1_gen.getColumnCount()-1).setValue(0);
			}
        				//alert("pr,m "+queryrept_prmtl1_gen.getColumnCount());
		//								alert("stting 0 in band ");
		  for(var i=0;i<rept_query_gen.getRowsNum();i++)
			{
							//	alert("stting 0 in query ");
				 rept_query_gen.cells(rept_query_gen.getRowId(i),0).setValue(module);
				 rept_query_gen.cells(rept_query_gen.getRowId(i),1).setValue(rcode);
				 rept_query_gen.cells(rept_query_gen.getRowId(i),rept_query_gen.getColumnCount()-1).setValue(0);				 
				 //alert("  "+queryrept_grdcltl2_gen.cells(queryrept_grdcltl2_gen.getRowId(i),0).getValue());
			} //rept_column_gen
		   for(var i=0;i<rept_bandmst_gen.getRowsNum();i++)
			{
//				alert("stting 0 in band ");
				 rept_bandmst_gen.cells(rept_bandmst_gen.getRowId(i),0).setValue(module);
				 rept_bandmst_gen.cells(rept_bandmst_gen.getRowId(i),1).setValue(rcode);
				 rept_bandmst_gen.cells(rept_bandmst_gen.getRowId(i),rept_bandmst_gen.getColumnCount()-1).setValue(0);				 
				 //alert("  "+queryrept_grdcltl2_gen.cells(queryrept_grdcltl2_gen.getRowId(i),0).getValue());
			}
						//	alert("stting 0 in query ");
			
        		//	alert("stting 0 in column ");
			 for(var i=0;i<rept_column_gen.getRowsNum();i++)
			{
												//alert("stting 0 in column ");
				 rept_column_gen.cells(rept_column_gen.getRowId(i),0).setValue(module);
				 rept_column_gen.cells(rept_column_gen.getRowId(i),1).setValue(rcode);
				 rept_column_gen.cells(rept_column_gen.getRowId(i),rept_column_gen.getColumnCount()-1).setValue(0);				 
				 //alert("  "+queryrept_grdcltl2_gen.cells(queryrept_grdcltl2_gen.getRowId(i),0).getValue());
			}
			
		  }//try
		     catch(e)
			{
				//alert(" Exception   "+e );
			}
	//}
}
// Copy		
/************** BELOW EXEQ*************/
function execute (res)
{
	var xmlnm=trim(res)+"#";
	tableData=xmlnm;
	var xmlnm = xmlnm.split("#");//
     var value="";
	 getResultData=xmlnm[1];
	 	// alert("res is =>" +res );
	// alert("in defm res  "+res);
	
	if ((res.toUpperCase()).indexOf("EXCEPTION")!=-1)
	{
		valStr ="";
		getResultData="";
		//alert("tableLevel1  "+tableLevel1);
         if(tableLevel1 == 0)
		 {
//			 		alert("COMES");
            showAlert("3006^","","",1);
			 validFlag=1;
			 validFieldFlag=1;
    		 fldobj.focus();
		 }
	  	return;
	}
	if (xmlnm[1].indexOf(bean[0])!= -1)	
	{
	    SetVal(FormObj,xmlnm[1],null);
      //if(tempFlag !=1 )
	    exeQryFlag=1;
	}
	else if (xmlnm[1].indexOf(bean[1])!=-1)
	{
		// exeQryFlag=1;
     	SetVal(FormObj,xmlnm[1],rept_query_gen);
	}
	else if (xmlnm[1].indexOf(bean[2])!=-1)
	{
		 //exeQryFlag=1;
		// alert(" here 1 "+xmlnm[1]);
    	SetVal(FormObj,xmlnm[1],rept_bandmst_gen);
	}
	else if (xmlnm[1].indexOf(bean[3])!=-1)
	{
		// exeQryFlag=1;
     	SetVal(FormObj,xmlnm[1],rept_column_gen);
	}
	//else if (xmlnm[1].indexOf("rept_perdefineband_gen")!=-1)
	else if (xmlnm[1].indexOf("rept_perdefineband_gen")!=-1)
	{ //rept_perdefineband_gen
				//alert(" here 2 "+xmlnm[1]);
		SetVal(FormObj,xmlnm[1],rept_bandmst_gen);
	}
/*	else if (xmlnm[1].indexOf("rept_bandmst_gen")!=-1)
	{
		alert(" here  2 "+xmlnm[1]);
     	SetVal(FormObj,xmlnm[1],rept_bandmst_gen);
		 //exeQryFlag=1;
	}
*/	
	else if (xmlnm[1].indexOf('queryrept_prmtl1_gen')!= -1)	
    {
		
		//alert("flag="+exeQryFlag);
//				if(copyFlg!=1)
				SetVal(FormObj,xmlnm[1],queryrept_prmtl1_gen);
	}
	
 }

function getcurobj(curobj)
{
	window.status="curobj.id: "+curobj.id+" fldobj.id: "+fldobj.id+" validFlag: "+validFlag;
	if((curobj.id)!=(fldobj.id) && validFlag==1 )
	{
		validFieldFlag=1;
		fldobj.focus();
	}
	else
	{
		validFieldFlag=0;
	}
}
function save_fun()
{
	var j;
	var validformflag=0;
	var noOfFld=0;
	//alert(1);
	if (saveFlagExe==1)
	{
		for(var bandrowno=0;bandrowno<rept_bandmst_gen.getRowsNum();bandrowno++)
		{
			rept_bandmst_gen.cells2(bandrowno,rept_bandmst_gen.getColumnCount()-1).setValue(0);
		}
	}
	//alert(2);
	while(BeanArray[''+"0"+'*'+noOfFld])
	{
		noOfFld=noOfFld+1;
	}
		
	for(j=0;j<noOfFld;j++)
	{	
    	validFlag=0;
		var ob=document.getElementById(BeanArray[''+0+'*'+j]);
//		ob.disabled=false;
  //     alert("ob.disabled"+ document.getElementById("srvm_srvctaxctg").disabled);

		if(ob.type!="hidden" && ob.id!="rdf_filename")
		{
			//alert("object "+ob.value +ob.id);
		    callValidate(ob);
			if(validFlag!=0)
			{
				ob.focus();
				validformflag=1;
				break;
			}
		}
	}
	
	if(validformflag==0)
	{
		var sv_flg1=true; //queryrept_prmtl1_gen
		//alert("grd 1");
	//	sv_flg1 = total_grid_validate(queryrept_prmtl1_gen,GridBean["0"+"*"+"0"+"*"+"0"]);
		///		alert("grd 11    "+sv_flg1);
	/*	if(sv_flg1)
		sv_flg1 = total_grid_validate(rept_query_gen,GridBean["1"+"*"+"1"+"*"+"1"]);
		if (sv_flg1)
		{
			//alert("1 "+sv_flg1);
		   sv_flg1 = total_grid_validate(rept_bandmst_gen,GridBean["2"+"*"+"2"+"*"+"2"]);
		   if (sv_flg1)
		   {
		//	   			alert("2 "+sv_flg1);
				sv_flg1 = total_grid_validate(rept_column_gen,GridBean["2"+"*"+"2"+"*"+"2"]);
		   }
		}*/
		if(sv_flg1)
		{
		if(showAlert("1501^","","",2))
		{
			document.getElementById("rdf_entrystatus").value='A';
			generate_grid_data(queryrept_prmtl1_gen);
			generate_grid_data(rept_query_gen);
			generate_grid_data(rept_bandmst_gen);
			generate_grid_data(rept_column_gen);			
			//alert("before");
			 enableAll(FormObj);		
				//alert("after");		 
			 var wotypeval=document.getElementById('rdf_reportcode').value;
			 //record saved with .....
			 showAlert("1502^"," "+wotypeval,"",1);
			 location.replace("rept_defmst_gen_frm.jsp?module="+document.getElementById("module_name").value);
		}
		}
	}
}
function gen_and_save()
{
   save_fun();
   //TO GENERATE REPORT
   generateQry(document.getElementById("rdf_reportcode").value,'R','jsplib_fin//loadQuery.jsp',document.getElementById("module_name").value)//'REPORT'
   //alert("Processing");
   location.replace(document.URL.substring(0,(document.URL.lastIndexOf("SCHOOL")+6))+"/jsplib_fin/loadReport.jsp?reportCode="+document.getElementById("rdf_reportcode").value+"&reptfrm=G&module="+document.getElementById('module_name').value);
   showAlert(document.getElementById("rdf_reportcode").value+".jrxml","10067^","",1);
	var url=document.URL;
	location.replace("rept_defmst_gen_frm.jsp?module="+document.getElementById("module_name").value);
}

function save_and_close()
{
	//http://172.100.31.1:8081/ERPMIMrept_defmst_gen_frm.jsp?module=MIM
	save_fun();
	if (document.getElementById("module_name").value=='AFI')
	{
		location.replace(document.URL.substring(0,document.URL.indexOf("SCHOOL")+6)+"/menu/afi_erpmenu.html");
	}
	else if (document.getElementById("module_name").value=='MIM')
	{
		location.replace(document.URL.substring(0,document.URL.indexOf("ERP")+3)+"/menu/mim_erpmenu.html");
	}
	else if (document.getElementById("module_name").value=='GEN')
	{
		location.replace(document.URL.substring(0,document.URL.indexOf("SCHOOL")+6)+"/menu/gen_erpmenu.html");
	}
}
function doOnRowSelected(id)
{
  	gridObj = this;
	id=id;
}
/*
function doOnRowSelected(id)
{
	gridObj=this;
}
*/


