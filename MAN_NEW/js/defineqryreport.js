var columnStr="";
var dataformatcoltlrObj="";
var dataformatvaltlrObj="";
var mainquery="select ";
var showfiterby="";
var showseqsort="";
var selqry="";
var colmfield="";
var counter=0;
function extraOnProgramLoad()
{
	counter=1;
}

function extraOnFieldFocus(currentObject)
{
	
}

function extraOnFieldBlur(currentObject)
{
}
function extraDoOnCheck(rowId, cellInd, state)
{
	
	var grdObject=getGridObject('defrepqrymaptlr');
	//grdObject.selectRow(rowId-1,true);*/
	/*alert(rowId+"---"+chk);
	alert(state);*/
	if(state)
	{
		//setPropertyValue('studentdatacheck','drqm_dispseq','required','Y');
		//alert(rowId+"=="+gridObj.getRowIndex(rowId));
		//grdObject.selectRow(grdObject.getRowIndex(rowId),true);
		set_field_value("defrepqrymaptlr","drqm_dispseq",counter++,Number(rowId)-1);
	}
	else
	{   
		set_field_value("defrepqrymaptlr","drqm_dispseq","",Number(rowId)-1);
	}
}
function preValidation(gridobj,rowno,colno,colnm,colval)
{
	// cursor on first editable column of last row at that time if validation not required of that column 
	// then this last row delete using this doOnPreValidation function can do
	var status=doOnPreValidation(gridobj,rowno,colno,colnm,colval); 
	return status;
}

function extra_cell_validation(gridobj,rowno,colno,colnm,colval)
{
// after validation of last editable column add blank row
//alert(gridobj+"   "+rowno+",   "+colno+",    "+colnm+",     "+colval);
  var status=doOnExtraCellValidation(gridobj,rowno,colno,colnm,colval);
  if(colnm=="dfm_cmpoprtr" && !isBlank(colval))
		{
			
			 var fltrtblcde=get_field_value('datafiltermap','dfm_tablecode',rowno-1); 
			 var fltrclcde=get_field_value('datafiltermap','dfm_columncode',rowno-1);
			 alert(fltrtblcde);
			 alert(fltrclcde);
			 var getdatatype="select  data_type from user_tab_columns where table_name = '"+fltrtblcde+"' and column_name = '"+fltrclcde+"'";
			 
			 newExecuteQuery("datafiltermap",'',"jsplib/exeLoadData.jsp","n","MAN",'detail',getdatatype);
			 var dtp=getResultData;
			 //alert(getResultData);
			 //ssetPropertyValue('studentmstr','stm_prnno','lovname','WCE_LOV');
				if(dtp=='DATE')
				{ 
					//alert(getResultData);
					setPropertyValue('datafiltermap','dfm_valuefrom','lovqry','commondatelov');
					setPropertyValue('datafiltermap','dfm_valueto','lovqry','commondatelov');
				}
				else 
				{
					setPropertyValue('datafiltermap','dfm_valuefrom','lovqry','commonlov');
					setPropertyValue('datafiltermap','dfm_valueto','lovqry','commonlov');   
				}
				
			if(colval=='BETWEEN')
			{   setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ed');
			    //setPropertyValue('datafiltermap','dfm_valueto','required','y');
				setPropertyValue('datafiltermap','dfm_valueto','column_type','ed');
			}
			if(colval=='LIKE')
			{
				setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ed');
			}if(colval=='IN')
			{
				setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ed');
			}
			if(colval=='NOT IN')
			{
				setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ed');
			}
			if(colval=='=')
			{
				setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ed');
			}
			/*if(colval=='IS NOT NULL')
			{   setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ro');
				setPropertyValue('datafiltermap','dfm_valueto','column_type','ro');
			}*/
			/*if(colval=='IS NULL')
			{   setPropertyValue('datafiltermap','dfm_valuefrom','column_type','ro');
				setPropertyValue('datafiltermap','dfm_valueto','column_type','ro');
			}*/
		}
	 
		if(colnm=='drqm_dispseq' && colval!='')
		{
			    var srObj=getGridObject('defrepqrymaptlr');
				var dispseq = new Array(40);
				var cmplt=0;
				var cnt=0;
			 
			 
			 
						for(var i=0;i<srObj.getRowsNum();i++)
							{
								var t=get_field_value('defrepqrymaptlr','drqm_select',i);
							
								if(Number(t))
								{ 
									if(Number(colval)==Number(get_field_value('defrepqrymaptlr','drqm_dispseq',i))&& i!=rowno-1)
									       {
					                     	showAlert("Duplicate Row Value!","","",1);
											return false;
										   }
						           } 
									   
							}
							 
		 	 
						 
		}
						
						 
		
		
	
		
  return status;
}

 
function doOnRowSelected(id)
{
//	alert(document.getElementById('dataEntry'));
   doOnRowSelected_V1(this);
}

function myKeyListener(ev,sad)
{
  return;
}

function save_fun()
{   

    var qr="select count(*) from defrepqrymaphdr where drqmhdr_defid='"+document.getElementById('drqmhdr_defid').value+"'";
	newExecuteQuery("defrepqrymaphdr","","jsplib/exeLoadData.jsp","n","MAN",'master',qr);
	//alert(getResultData);
	var f=Number(getResultData);
	if(Number(f)>0)
	{
		exeQryFlag=1;
	}
	else
	{
		exeQryFlag=0;
	}
	 
	doOnSave();
}

function afterExecuteQuery(tableName)
 {   if(exeQryFlag==1)
	document.getElementById('showdata').style.display='none';
 }
 
function onTabInt()
{
//	data_tabbar.setOnSelectHandler(tabSelect);
}
function tabSelect(clickTab,exitTab)
{
		return true;
}
 function showvalue()
{
//	data_tabbar.setOnSelectHandler(tabSelect);
//alert("fdg");
var tbnm=document.getElementById('drqmhdr_tablecode').value;
 
    var user="select sch_varvalue from configurations_prm_gen where sch_varname='USER_NAME'";
	    dummyInsDel();
		 
	newExecuteQuery("defrepqrymaphdr",'',"jsplib/exeLoadData.jsp","n","MAN",'master',user);
	 
	var n="select ''drqm_defid,table_code drqm_tablecode,column_code drqm_colomncode,column_name column_name ,''drqm_select,''drqm_dispseq,''drqm_sortby,''drqm_sortorder,''drqm_countby,''drqm_sumof,''drqm_avgof from qurybuilddeftlr where column_name is not null and table_code='"+tbnm+"' order by 4";
newExecuteQuery("defrepqrymaptlr",'nill',"jsplib/exeLoadData.jsp","n","MAN",'detail',n);
dummyInsDel();
setZeroValue('defrepqrymaptlr');
		
var t="select ''dfm_defid,table_code dfm_tablecode,column_code dfm_columncode,column_name column_name ,''dfm_cmpoprtr,''dfm_valuefrom,''dfm_valueto from qurybuilddeftlr where column_name is not null and table_code='"+tbnm+"' and column_cond='Y'  order by 4";
newExecuteQuery("datafiltermap",'nill',"jsplib/exeLoadData.jsp","n","MAN",'detail',t);
dummyInsDel();
setZeroValue('datafiltermap');
		
		alert("Processing Completed!");
	//	
}

function showfiterbyqry()
{
	var fltrObj=getGridObject('datafiltermap');
	
	var fltrclnm="";
	var fltropr="";
	var fltrqry="";
	var finalfltrqry="";
	var fltrtblnm="";
	var cnt=0; 	
	for(var i=0;i<fltrObj.getRowsNum();i++)
	{
		var t=get_field_value('datafiltermap','dfm_cmpoprtr',i);
		if(t!="")
		{  //alert(t);
		     
		     fltrtblnm=get_field_value('datafiltermap','dfm_tablecode',i); 
		     fltrclnm=get_field_value('datafiltermap','dfm_columncode',i);
		     fltropr=get_field_value('datafiltermap','dfm_cmpoprtr',i);
		     fltrvaluefrm=get_field_value('datafiltermap','dfm_valuefrom',i);
			 
		 var getdatatype="select  data_type from user_tab_columns where table_name = '"+fltrtblnm+"' and column_name = '"+fltrclnm+"'";
			 
			 newExecuteQuery("datafiltermap",'',"jsplib/exeLoadData.jsp","n","MAN",'detail',getdatatype);
			 var dtp=getResultData;
			 var resultd="";
			 var resultd1="";
				 if(fltropr=='BETWEEN')
						   {
								fltrvalueto=get_field_value('datafiltermap','dfm_valueto',i);
								resultd=fltrvaluefrm;	
								resultd1=fltrvalueto;
								if(resultd1=='')
								{
									alert("Please Enter Both values!");
								}
								  if(dtp=='VARCHAR2')
								   {
							
									resultd="'"+fltrvaluefrm+"'";	
									fltrvalueto="'"+resultd1+"'";
									
								  } 
								   if(cnt==0)
										 {
											  fltrqry=" where "+fltrclnm+" "+fltropr+' '+resultd+" and "+fltrvalueto+" and ";
											 cnt=1;
										 }
										 else
										 {
											  fltrqry=""+fltrclnm+" "+fltropr+' '+resultd+" and "+fltrvalueto+" and ";
											  
										 }
				    
		          	   }
			   else  if(fltropr=='NOT BETWEEN')
			   {
				    fltrvalueto=get_field_value('datafiltermap','dfm_valueto',i);
					resultd=fltrvaluefrm;	
				    resultd1=fltrvalueto;
					if(resultd1=='')
								{
									alert("Please Enter Both values!");
								}
					  if(dtp=='VARCHAR2')
			           {
			    
	                    resultd="'"+fltrvaluefrm+"'";	
						fltrvalueto="'"+resultd1+"'";
				        
			          } 
					   if(cnt==0)
							 {
								  fltrqry=" where "+fltrclnm+" "+fltropr+' '+resultd+" and "+fltrvalueto+" and ";
								 cnt=1;
							 }
							 else
							 {
								  fltrqry=""+fltrclnm+" "+fltropr+' '+resultd+" and "+fltrvalueto+" and ";
								  
							 }
				   
				   
				   
			   }
				else if(fltropr=='LESS THAN')
				   {
						fltrvalueto=get_field_value('datafiltermap','dfm_valueto',i);
						resultd=fltrvaluefrm;	
						 if(cnt==0)
							 {
								  fltrqry=" where "+fltrclnm+" "+'<'+' '+resultd+" and ";
								  cnt=1;
							 }
							 else
							 {
								  fltrqry=""+fltrclnm+" "+'<'+' '+resultd+" and ";
								  
							 }
					   
					   
					   
				   }
			   else if(fltropr=='LESS THAN EQUAL TO')
			   {
				    fltrvalueto=get_field_value('datafiltermap','dfm_valueto',i);
					resultd=fltrvaluefrm;	
				     if(cnt==0)
						 {
							  fltrqry=" where "+fltrclnm+" "+'<='+' '+resultd+" and ";
							  cnt=1;
						 }
						 else
						 {
							  fltrqry=""+fltrclnm+" "+'<='+' '+resultd+" and ";
							  
						 }
				   
				   
				   
			   }
			    else if(fltropr=='GREATER THAN')
			   {
				    fltrvalueto=get_field_value('datafiltermap','dfm_valueto',i);
					resultd=fltrvaluefrm;	
				     if(cnt==0)
					 {
						  fltrqry=" where "+fltrclnm+" "+'>'+' '+resultd+" and ";
						  cnt=1;
					 }
					 else
					 {
						  fltrqry=""+fltrclnm+" "+'>'+' '+resultd+" and ";
						  
					 }
				   
				   
				   
			   }
			    else if(fltropr=='GREATER THAN EQUAL TO')
			   {
				    fltrvalueto=get_field_value('datafiltermap','dfm_valueto',i);
					resultd=fltrvaluefrm;	
				     if(cnt==0)
		        	 {
				        fltrqry=" where "+fltrclnm+" "+'>='+' '+resultd+" and ";
				         cnt=1;
			          }
						 else
						 {
							  fltrqry=""+fltrclnm+" "+'>='+' '+resultd+" and ";
							  
						 }
				  
			   }
				else if(fltropr=='IN')
				{
					resultd=fltrvaluefrm;
					 if(cnt==0)
						 {
							  fltrqry=" where "+fltrclnm+" "+fltropr+' '+resultd+" and ";
							  cnt=1;
						 }
						 else
						 {
							  fltrqry=""+fltrclnm+" "+fltropr+' '+resultd+" and ";
							  
						 }
					
					
				}
				else if(fltropr=='NOT IN')
				{
					resultd=fltrvaluefrm;
					 if(cnt==0)
						 {
							  fltrqry=" where "+fltrclnm+" "+fltropr+' '+resultd+" and ";
							  cnt=1;
						 }
						 else
						 {
							  fltrqry=""+fltrclnm+" "+fltropr+' '+resultd+" and ";
							  
						 }
					
					
				}
					else if(fltropr=='IS NOT NULL'||fltropr=='IS NULL')
					{
						 resultd=fltrvaluefrm;
						 if(cnt==0)
							 {
								  fltrqry=" where "+fltrclnm+" "+fltropr+' '+resultd+" and ";
								  cnt=1;
							 }
							 else
							 {
								  fltrqry=""+fltrclnm+" "+fltropr+' '+resultd+" and ";
								  
							 }
						
					}
					else if(fltropr=='LIKE')
					{
						 resultd="'"+fltrvaluefrm+"'";	
						 if(cnt==0)
							 {
								  fltrqry=" where "+fltrclnm+" "+fltropr+' '+resultd+" and ";
								  cnt=1;
							 }
							 else
							 {
								  fltrqry=""+fltrclnm+" "+fltropr+' '+resultd+" and ";
								  
							 }
						
					}
					else if(fltropr=='NOT LIKE')
					{
						 resultd="'"+fltrvaluefrm+"'";	
						 if(cnt==0)
							 {
								  fltrqry=" where "+fltrclnm+" "+fltropr+' '+resultd+" and ";
								  cnt=1;
							 }
							 else
							 {
								  fltrqry=""+fltrclnm+" "+fltropr+' '+resultd+" and ";
								  
							 }
						
					}
	 else
	 {
			 if(dtp=='VARCHAR2')
			 {
			    
	             resultd="'"+fltrvaluefrm+"'";	
				  
			 }
			 else if(dtp=='DATE')
			 {
				 
			     var e="select to_char(to_date('"+fltrvaluefrm+"','dd/mm/yyyy'),'dd/mm/yyyy') from dual";
				 newExecuteQuery("datafiltermap",'',"jsplib/exeLoadData.jsp","n","MAN",'detail',e);
			     var dtfrmt=getResultData;
				 resultd="'"+dtfrmt+"'";
				  
			 }
			 else
			 { 
			 resultd=fltrvaluefrm;
			 
			 }
			 
			 if(cnt==0)
			 {     //alert("0");
				  fltrqry=" where "+fltrclnm+" "+fltropr+' '+resultd+" and ";
				  cnt=1;
			 }
			 else
			 {
				// alert("1");
				  fltrqry=""+fltrclnm+" "+fltropr+' '+resultd+" and ";
				  
			 }
			 
	 }
			 
			 finalfltrqry=finalfltrqry+fltrqry;
		  // fltrqry=fltrclnm+t+
		}
	 
	}
	//alert(finalfltrqry);
	 var lengthoffinalfltrqry=Number(finalfltrqry.length);
	  showfiterby = finalfltrqry.substring(0, lengthoffinalfltrqry-4);
	// alert(showfiterby);
}

function showseqsortqry()
{
var srObj=getGridObject('defrepqrymaptlr');
var cnt=0;
var sortseq = new Array(40);
var srtclmn="";
var srtby="";
var srtmnstr="";
var cnt1=0;
for(var i=0;i<srObj.getRowsNum();i++)
	{
		var t=get_field_value('defrepqrymaptlr','drqm_sortorder',i);
		 
		if(Number(t))
		{ 
		 sortseq[cnt1]=Number(get_field_value('defrepqrymaptlr','drqm_sortorder',i));
		    cnt1++;
		  
		}
		
	}
 sortseq.sort();	
 
  for(var j=0;j<sortseq.length;j++)
	   {
		     for(var i=0;i<srObj.getRowsNum();i++)
	             {
		              var t=get_field_value('defrepqrymaptlr','drqm_sortorder',i);
		                      if(Number(sortseq[j])==Number(t))
		                             { 
			 
			  
										   srtclmn=get_field_value('defrepqrymaptlr','drqm_colomncode',i);
										   srtby =get_field_value('defrepqrymaptlr','drqm_sortby',i);
										   colomnme=srtclmn+' '+srtby+',';
										   srtmnstr=srtmnstr+colomnme;
									  
		          
			   
			                         }
		           }
	 
	    }
	  var len=Number(srtmnstr.length);
	  showseqsort ="order by "+srtmnstr.substring(0, len-1);
	 // alert(showseqsort);
}

function showselqry()
{
	var srObj=getGridObject('defrepqrymaptlr');
	var dispseq = new Array(40);
	var clnm="";
	var alnm="";
	var cmpltstring="";
	var cnt=0;
	
	
for(var i=0;i<srObj.getRowsNum();i++)
	{
		var t=get_field_value('defrepqrymaptlr','drqm_select',i);
  		if(Number(t))
		{ 
			dispseq[cnt]=Number(get_field_value('defrepqrymaptlr','drqm_dispseq',i));	
		    cnt++;	
			 
		}
	}
	//alert(dispseq);
dispseq.sort(function(a, b){return a-b});	
//alert(dispseq);
for(var j=0;j<dispseq.length;j++)
	{
		for(var i=0;i<srObj.getRowsNum();i++)
	     {
		    var t=get_field_value('defrepqrymaptlr','drqm_dispseq',i);
		   if(Number(dispseq[j])==Number(t))
		     { 
			       clnm=get_field_value('defrepqrymaptlr','drqm_colomncode',i);
		           //alnm =get_field_value('defrepqrymaptlr','column_name',i);
		           colomnme=clnm+',';
			       cmpltstring=cmpltstring+colomnme;
		           var tablename=get_field_value('defrepqrymaptlr','drqm_tablecode',i);		   
			 }
		 }
	}
	  var len=Number(cmpltstring.length);
      var res = cmpltstring.substring(0, len-1);
      selqry=mainquery+res+" from "+tablename+" ";	
		//alert(selqry);
}
function showqrydata()
{
	 	var srObj=getGridObject('defrepqrymaptlr');
	    var ct=0;
		var ct1=0;
		var cnt2=0;
	   for(var i=0;i<srObj.getRowsNum();i++)
	   {    
	  	   var tt=get_field_value('defrepqrymaptlr','drqm_select',i);
		   var ss=get_field_value('defrepqrymaptlr','drqm_sortorder',i);
		   var q=get_field_value('defrepqrymaptlr','drqm_dispseq',i); 
		    if(Number(tt))
			{  
				ct++;	
			}
			 if(Number(ss))
			{  			 
			
			
				ct1++;	
				 
			}
			 if(Number(q))
			{  			 
				cnt2++;	
				 
			}
		}	   
	if(ct==0)
	{
		alert("Please Select At Least One Field!");
		document.getElementById('drqmhdr_query').value="You Didnt Select Any Field!!"
	}
	else if(cnt2==0)
	{
		alert("Please Give Sequence Number To Field!");
	}
	else
	{
	  showselqry();
	  if(ct1>0){
	  	showseqsortqry();
	  }
	  showfiterbyqry();
	 
	  var ordqry=selqry+""+showfiterby+showseqsort;   
		 
	  document.getElementById('drqmhdr_query').value=ordqry;
	  newExecuteQuery("qurybuilddeftlr",'drqmhdr_query',"jsplib/exeLoadData.jsp","n","MAN",'master',ordqry);
	  if(!isBlank(getExp))
	  {
	     alert(getExp);
	  }
	  else
	  {
		  alert("Query Generated Successfully!");
	  }
	}
		

}
function fetchqrydata()
{
	//selectqueryfielddata();
	seleqry=document.getElementById('drqmhdr_query').value;
	var len=Number(seleqry.length);
	var endpos = seleqry.indexOf("from");
	//alert(pos);
	var res = seleqry.substring(7, endpos-1);
	var ttl= res.split(",");
	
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
	var wdstr=widthstr.substring(0, widthstr.length-1);
	var alstr=alignstr.substring(0, alignstr.length-1);
	var dtstr=dttypstry.substring(0, dttypstry.length-1);

	//alert(rostr);
	//mygrid.setImagePath("./codebase/imgs/");//path to images required by grid
	//  alert(res);
	var myarray = res.split(',');
	var sdf="";
	for(var i = 0; i < myarray.length; i++)
	{
		// alert(myarray[i]);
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
	//alert(seleqry);
	newExecuteQuery("cour",'nill',"jsplib/exeLoadData.jsp","n","MAN",'detail',seleqry);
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

