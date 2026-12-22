// JavaScript Document
//var FormObj = "";
var XmlFile = "";
var dictFile = "";	
var BeanArray = "";
var GridBean = "";
var LabelBean = "";
var validFlag=0;
var fldobj="";
var curobj="";
var valStr="";
var getResultData="";
var fl=0;
var val="";
var orgidFlag=0;
var exeQryFlag=0;
var fldQryFlag=0;
var queryrept_prmtl1_gen=null;
function doOnLoad_queryrept_prmtl1_gen()
{
		GridBean = "";						// grid ids & grid lables|fields	
		BeanArray = "";						// complete table, fields, properties
		LabelBean = ""						// form lable of the lablesfields
		//FormObj = "";
		XmlFile = "" ;
		dictFile  ="";
		validFlag=0;
		fldobj="";
		curobj="";
		valStr="";
		exeQryFlag=0;
		fldQryFlag=0;
		orgidFlag=0;
		fl=0;
		val="";
		queryrept_prmtl1_gen = null;
		getResultData="";
	    oldorgid="";

        // alert("1");
		XmlFile = "../../config/GEN/queryrept_prmtl1_gen.xml";
		dictFile = "../../config/english_DICT.xml";	
		//("2");
		GridBean = createFormBean("",XmlFile,"G");
		queryrept_prmtl1_gen = new dhtmlXGridObject('queryrept_prmtl1_gen');
		//alert("3");
		queryrept_prmtl1_gen.setImagePath("../../jslib/dhtmlxSuite_v412_pro/codebase/imgs/");
		queryrept_prmtl1_gen.setHeader(GridBean["0*0"]);
		queryrept_prmtl1_gen.setInitWidths("0,0,0,100,100,100,100,0,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,0,0");
//KIP		queryrept_prmtl1_gen.setInitWidths("0,0,0,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,0,0");
		queryrept_prmtl1_gen.setColAlign("left,left,left,right,left,left,left,left,left,left,left,left,right,right,right,left,left,left,left,left,left,left,left,left,left,left,left,left");
		queryrept_prmtl1_gen.setColTypes("ro,ro,ro,ed,ed,ed,coro,ed,ed,coro,coro,coro,ed,ed,ed,coro,ed,coro,ed,ed,ed,ed,ed,coro,ed,ed,ed,ed,ro"); //,ed
		var combobox=queryrept_prmtl1_gen.getCombo(6);  //5
		//coro,ed,coro,ed,coro  //5 6 8 9 10 13 15 17 23
		combobox.put("number","Number");
		combobox.put("real","Real");
		combobox.put("varchar","Varchar");
		combobox.put("date","Date");

		/*var combobox=queryrept_prmtl1_gen.getCombo(7); //6
		combobox.put("y","Yes");
		combobox.put("n","No");*/

		var combobox=queryrept_prmtl1_gen.getCombo(9);//8 
		//5 6 8 9 10 14 16 22
		combobox.put("r","Right");
		combobox.put("c","Center");
		combobox.put("l","Left");

		var combobox=queryrept_prmtl1_gen.getCombo(10); //9
		combobox.put("l","Lower");
		combobox.put("u","Upper");
		combobox.put("m","Mixed");
		
		var combobox=queryrept_prmtl1_gen.getCombo(11); //10
		combobox.put("y","Yes");
		combobox.put("n","No");
		
		var combobox=queryrept_prmtl1_gen.getCombo(15); //14
		combobox.put("y","Yes");
		combobox.put("n","No");
		
		var combobox=queryrept_prmtl1_gen.getCombo(17); //16  //required y/n
		combobox.put("y","Yes");
		combobox.put("n","No");
		
/*		var combobox=queryrept_prmtl1_gen.getCombo(17);
		combobox.put("y","Yes");
		combobox.put("n","No");
*/	
		var combobox=queryrept_prmtl1_gen.getCombo(23); //22
		combobox.put("y","Yes");
		combobox.put("n","No");

//		queryrept_prmtl1_gen.setOnEditCellHandler(doOnCellEdit);
//		queryrept_prmtl1_gen.setOnEditCellHandler(doOnRowSelected);
		queryrept_prmtl1_gen.attachEvent("onEditCell",doOnCellEdit);
		queryrept_prmtl1_gen.attachEvent("onRowSelect",doOnRowSelected);
		queryrept_prmtl1_gen.setSkin("dhx_skyblue");
		queryrept_prmtl1_gen.init();
		queryrept_prmtl1_gen.enableSmartRendering(true,10);
}
function callValidate_queryrept_prmtl1_gen(Ctrl)
{
			fldobj=Ctrl;
			validFlag=0;
			valid=validate(Ctrl.id,Ctrl.value);
			if(!valid)
			{
				validFlag=1;
				Ctrl.focus();
			}
}
function AddRow1_queryrept_prmtl1_gen()
{
	
		  if (queryrept_prmtl1_gen.getRowsNum()==0 || queryrept_prmtl1_gen.cells2(queryrept_prmtl1_gen.getRowsNum()-1,getColumnNo(queryrept_prmtl1_gen,"qrpm_prmid")).getValue()!="")
    	{
				// alert("alert3");
				addOneRow(queryrept_prmtl1_gen,"","I");
				copyFromValueAtAddRow(queryrept_prmtl1_gen);
//				queryrept_prmtl1_gen.cells(queryrept_prmtl1_gen.getSelectedId(),getColumnNo(queryrept_prmtl1_gen,"qrpm_notallowchar")).setValue('~!@$%*^');
				queryrept_prmtl1_gen.selectCell(queryrept_prmtl1_gen.getRowIndex(queryrept_prmtl1_gen.getSelectedId()),0,false,false,true);

			//copyFromValueAtAddRow(queryrept_prmtl1_gen);
		 //   rept_query_gen.cells(rept_query_gen.getRowId(rept_query_gen.getRowsNum()-1),getColumnNo(rept_query_gen,"srvt_srvcappl")).setValue("Y");		
		 }

	
//		addOneRow(queryrept_prmtl1_gen,"","I");
		
}

function getfocus_queryrept_prmtl1_gen(curobj)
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

function execute_queryrept_prmtl1_gen(res)
{
	//alert("Prmtr res => "+res);
			var xmlnm=trim(res)+"#";
			var xmlnm = xmlnm.split("#");

			getResultData=xmlnm[1];
			if ((res.toUpperCase()).indexOf("EXCEPTION")!=-1 )
			{
					validFlag=1;
					validFieldFlag=1;
					showAlert("3006^","","",1);
					fldobj.focus();
			}
			if (xmlnm[1].indexOf(bean[0])!= -1)	
		    {
				
				
				SetVal(FormObj,xmlnm[1],null);
		    }
}
function myKeyListener_queryrept_prmtl1_gen(ev,ky)
{ 
		var noofrow=queryrept_prmtl1_gen.getRowsNum();
				var noofcol=queryrept_prmtl1_gen.getColumnCount();
				if(ky=='TAB')
					{
						//(noofcol-7) here 7 coz 2 vales r gridname,tablename (frm xml gridcol n gridlables )and remaining 5 r entryby....entrystatus
						if((queryrept_prmtl1_gen.getSelectedCellIndex()== (noofcol-2)) && (queryrept_prmtl1_gen.getRowIndex(queryrept_prmtl1_gen.getSelectedId())==(noofrow-1))) 
						{
							addOneRow(queryrept_prmtl1_gen,"","I");
							copyFromValueAtAddRow(queryrept_prmtl1_gen);
							//queryrept_prmtl1_gen.selectCell(0,0,false,false,true);
						}
						 valStr="";	
					}
			return valStr;
     }
	function extra_cell_validation_insave(gridobj,rowno,colno,colnm,colval,saverowno)
   {
	if (extra_cell_validation(gridobj,rowno,colno,colnm,colval))
	{
		return true;
	}
	/*else if(colno==getColumnNo(gridobj,"qrpm_fieldqry") && colval !="") 
	{
		return true;
	}*/
	else
	{
		return false;
	}
}


 
function extra_cell_validation_queryrept_prmtl1_gen(gridobj,rowno,colno,colnm,colval)
{
	//alert(" extra 2  "+ getColumnNo(gridobj,"qrpm_prmid")+ "  colval "+ colval +" and  "+colno);
	  var  dupCheckFlag = 0;
    var rowId = rowno;
    if (colnm=="qrpm_fieldqry" && colval !="")
    { 
		 return true;
	 }
    if (colno==getColumnNo(gridobj,"qrpm_prmid") && colval !="")
   	{ 
		//alert(" extra 3");
		  var rowValueStr=colval+"~";	
		  var colNoStr=colno+"~";
		  var curRowNo=gridobj.getRowIndex(gridobj.getSelectedId());
		  if(duplicateChecking(gridobj,colNoStr,rowValueStr,curRowNo))
		  {
			 return false;
		 } 
	}
	return true;

}
function preValidation_queryrept_prmtl1_gen(gridobj,rowno,colno,colnm,colval)
{ 
	  if (colnm=="qrpm_fieldqry" && colval !="")
     { 
		 return false;
	  }
        if(gridobj.getHeaderCol(gridobj.getColumnCount()-1)=="queryrept_prmtl1_gen")
		 {
			   if(colno==getColumnNo(gridobj,"qrpm_prmid") && colval=="" && rowno==gridobj.getRowsNum() && rowno !=1)//5
				{
					
						 if(showAlert("3502^","","",2))
						  {
							  gridobj.deleteSelectedItem();	
							 document.getElementById("qrgc_colwidth1").focus();
						  }
				}
				else
				{
					return true;
				}
		}
}
function doOnRowSelected(id)
{
	gridobj = this;
	return true;
}