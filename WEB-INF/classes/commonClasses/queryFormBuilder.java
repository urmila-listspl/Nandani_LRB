package commonClasses;
import java.lang.*;
import java.beans.*;
import java.sql.*;
import java.io.File;
import java.io.FileWriter;
import java.io.FileReader;
import javax.xml.parsers.DocumentBuilder;
import javax.xml.parsers.DocumentBuilderFactory;
import javax.xml.transform.*;
import javax.xml.transform.dom.*;
import javax.xml.transform.stream.*;
import org.w3c.dom.Document;
import org.w3c.dom.Element;
import org.w3c.dom.Node;
import org.w3c.dom.NodeList;
import org.w3c.dom.NamedNodeMap;

public class queryFormBuilder
{

	public static String formBuildStr="Y";
	public static String jsStr="";
	public static String jspStr="";
	public static String xmlStr="";
	public static Connection conn=null;
	public static String path="";
	public static String module="";
	public static String formId="";
	public static String fileName="";
	public static String queryCode="";
	public static String queryTitle="";
	public static String dbprocwithprm="";
	public static String qrytoexecute="";
	public static String where="";
	public static String orderby="";
	public static int parameterCount=0;

	// queryrept_defmst_gen define master query
	public static String queryrept_defmst_gen="";
	// queryrept_prmtl1_gen define parameters query
	public static String queryrept_prmtl1_gen="";
	// queryrept_grdcltl2_gen define columns query
	public static String queryrept_grdcltl2_gen="";

	// master dummy define columns query
	public static String dummymaster="";

	// detail dummy define columns query
	public static String dummydetail="";

   public static String queryFormBuildFun(Connection p_conn,String p_path,String p_queryCode,String p_module)throws Exception
   {
		PreparedStatement queryrept_defmst_genPs=null;
		ResultSet queryrept_defmst_genRs=null;
	   try
	   {
		conn=p_conn;
		path=p_path;
		queryCode=p_queryCode;
		module=p_module;
		formId=queryCode.toLowerCase()+"_qry";
		queryrept_defmst_gen="select qrdf_desc,nvl(qrdf_dbprocwithprm,'`') qrdf_dbprocwithprm ";
		queryrept_defmst_gen=queryrept_defmst_gen+" ,nvl(qrdf_qrytoexecute,' ') qrdf_qrytoexecute ";
		queryrept_defmst_gen=queryrept_defmst_gen+" ,nvl(qrdf_where,' ') qrdf_where ";
		queryrept_defmst_gen=queryrept_defmst_gen+" ,nvl(qrdf_orderby,' ') qrdf_orderby ";
		queryrept_defmst_gen=queryrept_defmst_gen+" from queryrept_defmst_gen ";
		queryrept_defmst_gen=queryrept_defmst_gen+" where  qrdf_prgid='"+queryCode+"'";
		queryrept_defmst_gen=queryrept_defmst_gen+" and  qrdf_module='"+module+"'";
		queryrept_defmst_gen=queryrept_defmst_gen+" and  nvl(qrdf_qrytorept,'Q')='Q'";
		queryrept_defmst_genPs= conn.prepareStatement(queryrept_defmst_gen);
		queryrept_defmst_genRs=queryrept_defmst_genPs.executeQuery();
    	//System.out.println("\n in queryFormBuildFun = "+queryrept_defmst_gen);
		if(queryrept_defmst_genRs.next())
		{
			queryTitle=queryrept_defmst_genRs.getString(1);
			dbprocwithprm=queryrept_defmst_genRs.getString(2);
			qrytoexecute=queryrept_defmst_genRs.getString(3)+" ";
			where=queryrept_defmst_genRs.getString(4)+" ";
			orderby=queryrept_defmst_genRs.getString(5)+" ";
		}

		queryrept_prmtl1_gen="select lower(qrpm_prmid),qrpm_prmtitle,qrpm_datatype";
		queryrept_prmtl1_gen=queryrept_prmtl1_gen+",qrpm_coljustify,qrpm_colenabled,nvl(qrpm_colmaxval,'`') qrpm_colmaxvall";
		queryrept_prmtl1_gen=queryrept_prmtl1_gen+",nvl(qrpm_colminval,'`') qrpm_colminval,nvl( qrpm_colmaxlength,'`') qrpm_colmaxlength ";
		queryrept_prmtl1_gen=queryrept_prmtl1_gen+",nvl(qrpm_caserestriction,'m') qrpm_caserestriction";
		queryrept_prmtl1_gen=queryrept_prmtl1_gen+",nvl(qrpm_colreqd,'`') qrpm_colreqd,nvl(qrpm_colinitval,'`') qrpm_colinitval";
		queryrept_prmtl1_gen=queryrept_prmtl1_gen+",nvl(qrpm_iscodefield,'`') qrpm_iscodefield,nvl(qrpm_notallowchar,'`') qrpm_notallowchar";
		queryrept_prmtl1_gen=queryrept_prmtl1_gen+",nvl(qrpm_seprtvalfun,'`') qrpm_seprtvalfun,nvl(qrpm_lovreqd,'`') qrpm_lovreqd";
		queryrept_prmtl1_gen=queryrept_prmtl1_gen+",nvl(qrpm_lovname,'`') qrpm_lovname,nvl(qrpm_lovqry,'`') qrpm_lovqry";
		queryrept_prmtl1_gen=queryrept_prmtl1_gen+",nvl(qrpm_colmapping,'`') qrpm_colmapping,nvl(qrpm_copyvalfrm,'`') qrpm_copyvalfrm";
		queryrept_prmtl1_gen=queryrept_prmtl1_gen+",nvl(qrpm_fieldqry,'`') qrpm_fieldqry,'`' qrpm_link";
		queryrept_prmtl1_gen=queryrept_prmtl1_gen+",'`' qrgc_colsplitat,'`' qrgc_colapplto,'`' qrgc_colpstoothqry";
		queryrept_prmtl1_gen=queryrept_prmtl1_gen+",'`' qrgc_aggregatefun";
		queryrept_prmtl1_gen=queryrept_prmtl1_gen+", 'master' tabletype,'queryParameter' tableid";
		queryrept_prmtl1_gen=queryrept_prmtl1_gen+",'`' qrgc_colwidth ";
		queryrept_prmtl1_gen=queryrept_prmtl1_gen+",nvl(qrpm_listitemvalue,'`') qrpm_listitemlabel";
		queryrept_prmtl1_gen=queryrept_prmtl1_gen+",nvl(qrpm_listitemlabel,'`') qrpm_listitemlabel";
		queryrept_prmtl1_gen=queryrept_prmtl1_gen+",nvl(qrpm_popquery,'`') qrpm_popquery";
		queryrept_prmtl1_gen=queryrept_prmtl1_gen+",'`' qrpm_colspan";
		queryrept_prmtl1_gen=queryrept_prmtl1_gen+" from queryrept_prmtl1_gen ";
		queryrept_prmtl1_gen=queryrept_prmtl1_gen+" where qrpm_prgid='"+queryCode+"'";
		queryrept_prmtl1_gen=queryrept_prmtl1_gen+" and  qrpm_module='"+module+"'";
		queryrept_prmtl1_gen=queryrept_prmtl1_gen+" and  nvl(qrpm_qryorrpt,'Q')='Q'";

		queryrept_prmtl1_gen=queryrept_prmtl1_gen+" order by qrpm_dispseq";

		queryrept_grdcltl2_gen="select lower(qrgc_colid) qrpm_prmid,qrgc_colnm qrpm_prmtitle,qrgc_coltype qrpm_datatype";
		queryrept_grdcltl2_gen=queryrept_grdcltl2_gen+",qrgc_colalign qrpm_coljustify,'y' qrpm_colenabled,'`' qrpm_colmaxval";
		queryrept_grdcltl2_gen=queryrept_grdcltl2_gen+",'`' qrpm_colminval,'`' qrpm_colmaxlength,'m' qrpm_caserestriction";
		queryrept_grdcltl2_gen=queryrept_grdcltl2_gen+",'n' qrpm_colreqd,'`' qrpm_colinitval,'`' qrpm_iscodefield,'`' qrpm_notallowchar";
		queryrept_grdcltl2_gen=queryrept_grdcltl2_gen+",'`' qrpm_seprtvalfun,'`' qrpm_lovreqd,'`' qrpm_lovname,'`' qrpm_lovqry";
		queryrept_grdcltl2_gen=queryrept_grdcltl2_gen+",'`' qrpm_colmapping,'`' qrpm_copyvalfrm";
		queryrept_grdcltl2_gen=queryrept_grdcltl2_gen+",'`' qrpm_fieldqry,nvl(qrgc_link,'`') qrgc_link";
		queryrept_grdcltl2_gen=queryrept_grdcltl2_gen+",nvl(to_char(qrgc_colsplitat),'`') qrgc_colsplitat,nvl(qrgc_colapplto,'`') qrgc_colapplto";
		queryrept_grdcltl2_gen=queryrept_grdcltl2_gen+",nvl(qrgc_colpstoothqry,'`') qrgc_colpstoothqry,nvl(qrgc_aggregatefun,'`') qrgc_aggregatefun";
		queryrept_grdcltl2_gen=queryrept_grdcltl2_gen+", 'detail' tabletype,'query_table' tableid ";
		queryrept_grdcltl2_gen=queryrept_grdcltl2_gen+", qrgc_colwidth ";
		queryrept_grdcltl2_gen=queryrept_grdcltl2_gen+",'`' qrpm_listitemlabel";
		queryrept_grdcltl2_gen=queryrept_grdcltl2_gen+",'`' qrpm_listitemlabel";
		queryrept_grdcltl2_gen=queryrept_grdcltl2_gen+",'`' qrpm_popquery";
		queryrept_grdcltl2_gen=queryrept_grdcltl2_gen+",nvl(qrgc_colspan,'`') qrgc_colspan";
		queryrept_grdcltl2_gen=queryrept_grdcltl2_gen+" from queryrept_grdcltl2_gen ";
		queryrept_grdcltl2_gen=queryrept_grdcltl2_gen+" where qrgc_prgid='"+queryCode+"'";
		queryrept_grdcltl2_gen=queryrept_grdcltl2_gen+" and  qrgc_module='"+module+"'";
		//queryrept_grdcltl2_gen=queryrept_grdcltl2_gen+" and  instr(nvl(qrgc_colspan,'`'),'(')!=0";
		queryrept_grdcltl2_gen=queryrept_grdcltl2_gen+" order by qrgc_coldispseq";

		dummymaster="select 'prm_groupby' qrpm_prmid,'Group By' qrpm_prmtitle,'varchar2'  qrpm_datatype";
		dummymaster=dummymaster+",'l' qrpm_coljustify,'n' qrpm_colenabled,'`' qrpm_colmaxval";
		dummymaster=dummymaster+",'`' qrpm_colminval,'`' qrpm_colmaxlength,'m' qrpm_caserestriction";
		dummymaster=dummymaster+",'n' qrpm_colreqd,'`' qrpm_colinitval,'`' qrpm_iscodefield,'`' qrpm_notallowchar";
		dummymaster=dummymaster+",'`' qrpm_seprtvalfun,'`' qrpm_lovreqd,'`' qrpm_lovname,'`' qrpm_lovqry";
		dummymaster=dummymaster+",'`' qrpm_colmapping,'`' qrpm_copyvalfrm";
		dummymaster=dummymaster+",'`' qrpm_fieldqry,'`' qrgc_link";
		dummymaster=dummymaster+",'`' qrgc_colsplitat,'`' qrgc_colapplto";
		dummymaster=dummymaster+",'`' qrgc_colpstoothqry,'`' qrgc_aggregatefun";
		dummymaster=dummymaster+", 'master' tabletype,'queryParameter' tableid ";
		dummymaster=dummymaster+",'0' qrgc_colwidth ";
		dummymaster=dummymaster+",'`' qrpm_listitemlabel";
		dummymaster=dummymaster+",'`' qrpm_listitemlabel";
		dummymaster=dummymaster+",'`' qrpm_popquery";
		dummymaster=dummymaster+",'`' qrpm_colspan";
		dummymaster=dummymaster+" from dual ";

		dummydetail="select 'query_table' qrpm_prmid,'query_table' qrpm_prmtitle,'varchar2'  qrpm_datatype";
		dummydetail=dummydetail+",'l' qrpm_coljustify,'n' qrpm_colenabled,'`' qrpm_colmaxval";
		dummydetail=dummydetail+",'`' qrpm_colminval,'`' qrpm_colmaxlength,'m' qrpm_caserestriction";
		dummydetail=dummydetail+",'n' qrpm_colreqd,'`' qrpm_colinitval,'`' qrpm_iscodefield,'`' qrpm_notallowchar";
		dummydetail=dummydetail+",'`' qrpm_seprtvalfun,'`' qrpm_lovreqd,'`' qrpm_lovname,'`' qrpm_lovqry";
		dummydetail=dummydetail+",'`' qrpm_colmapping,'`' qrpm_copyvalfrm";
		dummydetail=dummydetail+",'`' qrpm_fieldqry,'`' qrgc_link";
		dummydetail=dummydetail+",'`' qrgc_colsplitat,'`' qrgc_colapplto";
		dummydetail=dummydetail+",'`' qrgc_colpstoothqry,'`' qrgc_aggregatefun";
		dummydetail=dummydetail+", 'detail' tabletype,'query_table' tableid ";
		dummydetail=dummydetail+",'0' qrgc_colwidth ";
		dummydetail=dummydetail+",'`' qrpm_listitemlabel";
		dummydetail=dummydetail+",'`' qrpm_listitemlabel";
		dummydetail=dummydetail+",'`' qrpm_popquery";
		dummydetail=dummydetail+",'`' qrpm_colspan";
		dummydetail=dummydetail+" from dual ";


		jsStr=createJs();
		jspStr=createJsp();
		xmlStr=callCreateXml();
     }
     catch(Exception e)
       {
		   formBuildStr="N";
           throw new Exception(" queryFormBuilder Done ==> "+e.toString());
       }
      return formBuildStr;
   }

   public static String createJs() throws Exception
   {
    	//System.out.println("\n Start createJs ");
		String jsStr="Y";
		fileName=path+"/"+module+"/js/"+formId+".js";
		File jsFile=new File(fileName);
		FileWriter jsFileWrite=new FileWriter(jsFile);
		PreparedStatement queryrept_grdcltl2_genPs=null;
		ResultSet queryrept_grdcltl2_genRs=null;
		//System.out.println("start createExtraJs for extra validation");
		String extraJs=path+"/"+module+"/js/"+formId+"_extra.js";
		File extraJsFile = new File(extraJs);
	    if(!extraJsFile.exists())
	    {
			FileWriter extraJsFileWrite=new FileWriter(extraJsFile);
			extraJsFileWrite=createExtraJs(extraJsFileWrite);
			extraJsFileWrite.close();
		}
		//System.out.println("end createExtraJs for extra validation");


		try
		{
			queryrept_grdcltl2_genPs= conn.prepareStatement(queryrept_grdcltl2_gen);
			queryrept_grdcltl2_genRs=queryrept_grdcltl2_genPs.executeQuery();
			String sumStr="Total:";//stat_total
			String countStr="Count:";//stat_count
			String avgStr="Average:";//stat_average
			int colCnt=1;
			String colsplitat="";
			queryrept_grdcltl2_genRs.next();
			queryrept_grdcltl2_genRs.next();
			String alignStr="['text-align:left'";
			while(queryrept_grdcltl2_genRs.next())
			{
				colsplitat=queryrept_grdcltl2_genRs.getString(22);
				String aggregatefun=queryrept_grdcltl2_genRs.getString(25).toLowerCase();
				if(!(aggregatefun.equals("`") || aggregatefun.equals("N")))
				{
					if(aggregatefun.indexOf("sum")!=-1)
					{
						if(colCnt>1)
						{
							sumStr=sumStr+",#stat_total";
						}
					}
					if(aggregatefun.indexOf("count")!=-1)
					{
						if(colCnt>1)
						{
							countStr=countStr+",#stat_count";
						}
					}
					if(aggregatefun.indexOf("average")!=-1)
					{
						if(colCnt>1)
						{
							avgStr=avgStr+",#stat_average";
						}
					}
				}
				else
				{
					sumStr=sumStr+",#cspan";
					countStr=countStr+",#cspan";
					avgStr=avgStr+",#cspan";
				}
				alignStr=alignStr+",'text-align:right;'";
				colCnt++;
			}
			alignStr=alignStr+"]";
			queryrept_grdcltl2_genPs.close();
			queryrept_grdcltl2_genRs.close();
			jsFileWrite.write("var tableObject='';");
			jsFileWrite.write("\nvar sumStr='';");
			jsFileWrite.write("\nvar countStr='';");
			jsFileWrite.write("\nvar avgStr='';");
			jsFileWrite.write("\nvar alignStr="+alignStr);
			jsFileWrite.write("\nfunction extraOnProgramLoad()");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\tvar status=befProgLoadExtra();");
			jsFileWrite.write("\n\tif(status)");
			jsFileWrite.write("\n\t{");
			jsFileWrite.write("\n\t\ttableObject=getGridObject('query_table');");
			jsFileWrite.write("\n\t\tsumStr='"+sumStr+"';");
			jsFileWrite.write("\n\t\tcountStr='"+countStr+"';");
			jsFileWrite.write("\n\t\tavgStr='"+avgStr+"';");
			if(sumStr.indexOf("stat_total")!=-1)
			{
				jsFileWrite.write("\n\t\ttableObject.attachFooter(sumStr,alignStr);");
			}
			if(countStr.indexOf("stat_count")!=-1)
			{
				jsFileWrite.write("\n\t\ttableObject.attachFooter(countStr,alignStr);");
			}
			if(avgStr.indexOf("stat_average")!=-1)
			{
				jsFileWrite.write("\n\t\ttableObject.attachFooter(avgStr,alignStr);");
			}
			if(!colsplitat.equals("`"))
			{
				jsFileWrite.write("\n\ttableObject.splitAt("+colsplitat+");");
			}
			jsFileWrite.write("\n\t\tdocument.getElementById('Run_Report_Excel').style.display='';");
			//jsFileWrite.write("\n\t\tvar itemId=document.getElementById('prm_groupby');");
			//jsFileWrite.write("\n\t\tvar columnId=grid_bean['0*0*0'].split(',');");
			//jsFileWrite.write("\n\t\tvar columnTitle=grid_bean['0*0'].split(',')");
			//jsFileWrite.write("\n\t\tvar len=columnId.length-2;");
			//jsFileWrite.write("\n\t\taddElementInList(itemId,'','');");
    		//jsFileWrite.write("\n\t\tfor(var cnt=0;cnt<len;cnt++)");
    		//jsFileWrite.write("\n\t\t{");
			//jsFileWrite.write("\n\t\taddElementInList(itemId,columnTitle[cnt],columnId[cnt]);");
    		//jsFileWrite.write("\n\t\t}");
			jsFileWrite.write("\n\t\tstatus=aftProgLoadExtra();");
			jsFileWrite.write("\n\t}");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction extraOnFieldFocus(currentObject)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\tvar status=befFieldFocusExtra(currentObject);");
			jsFileWrite.write("\n\tif(status)");
			jsFileWrite.write("\n\t{");
			jsFileWrite.write("\n\t\tstatus=aftFieldFocusExtra(currentObject);");
			jsFileWrite.write("\n\t}");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction extraOnFieldBlur(currentObject)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\tvar status=befFieldBlurExtra(currentObject);");
			jsFileWrite.write("\n\tif(status)");
			jsFileWrite.write("\n\t{");
			jsFileWrite.write("\n\t\tstatus=aftFieldBlurExtra(currentObject);");
			jsFileWrite.write("\n\t}");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction preValidation(gridobj,rowno,colno,colnm,colval)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\tvar status=befPreValidationExtra(gridobj,rowno,colno,colnm,colval);");
			jsFileWrite.write("\n\tif(status)");
			jsFileWrite.write("\n\t{");
			jsFileWrite.write("\n\t\tstatus=doOnPreValidation(gridobj,rowno,colno,colnm,colval); ");
			//jsFileWrite.write("\n\t\tstatus=aftPreValidationExtra(gridobj,rowno,colno,colnm,colval);");
			jsFileWrite.write("\n\t}");
			jsFileWrite.write("\n\treturn status; ");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction extra_cell_validation(gridobj,rowno,colno,colnm,colval)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\tvar status=befCellValidationExtra(gridobj,rowno,colno,colnm,colval);");
			jsFileWrite.write("\n\tif(status)");
			jsFileWrite.write("\n\t{");
			jsFileWrite.write("\n	  status=doOnExtraCellValidation(gridobj,rowno,colno,colnm,colval);");
			jsFileWrite.write("\n\t\t\tstatus=aftCellValidationExtra(gridobj,rowno,colno,colnm,colval);");
			jsFileWrite.write("\n\t\t\t}");
			jsFileWrite.write("\n\treturn status; ");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction doOnRowSelected(id)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\tvar status=befRowSelectedExtra(id);");
			jsFileWrite.write("\n\tif(status)");
			jsFileWrite.write("\n\t{");
			jsFileWrite.write("\n\t\tdoOnRowSelected_V1(this);");
			jsFileWrite.write("\n\t\taddRowId(id);");
			jsFileWrite.write("\n\t\tstatus=aftRowSelectedExtra(id);");
			jsFileWrite.write("\n\t}");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction myKeyListener(ev,key)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\treturn '';");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction save_fun()");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction afterExecuteQuery(tableName)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction onTabInt()");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction tabSelect(clickTab,exitTab)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\t\treturn true;");
			jsFileWrite.write("\n}//end function tabSelect");
			jsFileWrite.write("\nfunction fetchData()");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\tvar baseurl=document.URL;");
			jsFileWrite.write("\n\tvar p=baseurl.indexOf(projectName+'/');");
			jsFileWrite.write("\n\tp=baseurl.indexOf('/',p+1);");
			jsFileWrite.write("\n\tbaseurl=baseurl.substring(0,p+1);");
			jsFileWrite.write("\n\tvar paraString='?queryCode='+document.getElementById('queryCode').value;");
			jsFileWrite.write("\n\tparaString=paraString+'&module='+document.getElementById('module').value;");
			jsFileWrite.write("\n\tparaString=paraString+'&bsurl='+baseurl;");
			jsFileWrite.write("\n\tbaseurl=baseurl+'jsplib/createQueryCSV.jsp';");
			jsFileWrite.write("\n\tvar praCnt=0;");
			jsFileWrite.write("\n\tvar tableType=getPropertyValue(bean['0'],'','type');");
			jsFileWrite.write("\n\tif(tableType=='master')");
			jsFileWrite.write("\n\t{");
			jsFileWrite.write("\n\t\twhile(bean['0*'+praCnt])");
			jsFileWrite.write("\n\t\t{");
			jsFileWrite.write("\n\t\t\tvar paraName=bean['0*'+praCnt];");
			jsFileWrite.write("\n\t\t\tvar paravalue=document.getElementById(paraName).value;");
			jsFileWrite.write("\n\t\t\tparaString=paraString+'&'+paraName+'='+paravalue;");
			jsFileWrite.write("\n\t\t\tpraCnt+=1;");
			jsFileWrite.write("\n\t\t}");
			jsFileWrite.write("\n\t}");
			jsFileWrite.write("\n\tbaseurl=baseurl+paraString;");
			jsFileWrite.write("\n\tcallAjax(baseurl);");
			jsFileWrite.write("\n\tvar fileName=getResultData.split('#');");
			jsFileWrite.write("\n\tif(fileName[1]!='')");
			jsFileWrite.write("\n\t{");
			jsFileWrite.write("\n\t\t\tvar colLblQry='';");
			jsFileWrite.write("\n\t\tif(fileName[1].indexOf('~')!=-1)");
			jsFileWrite.write("\n\t\t{");
			jsFileWrite.write("\n\t\t\tcolLblQry=fileName[1].split('~');");
			jsFileWrite.write("\n\t\t\tfileName[1]=colLblQry[1];");
			jsFileWrite.write("\n\t\t\tcolLblQry=colLblQry[0];");
			jsFileWrite.write("\n\t\t}");
			jsFileWrite.write("\n\t\tfileName='../../config/tempxml/'+fileName[1];");
			jsFileWrite.write("\n\t\ttableObject.setCSVDelimiter('!!!!');");
			jsFileWrite.write("\n\t\ttableObject.clearAndLoad(fileName,function(){tableObject.selectRow(0,true);");
			jsFileWrite.write("\n\t\tif(!isBlank(colLblQry))");
			jsFileWrite.write("\n\t\t{");
			jsFileWrite.write("\n\t\t\tsetColumnLabels(colLblQry);");
			jsFileWrite.write("\n\t\t}");
			jsFileWrite.write("\n\t\t},'csv');");
			/*jsFileWrite.write("\n\tvar colnm=document.getElementById('prm_groupby').value;");
			jsFileWrite.write("\n\t\tif(colnm!='')");
			jsFileWrite.write("\n\t\t{");
			jsFileWrite.write("\n\t\t\tvar sumStrArray=sumStr.split(',');");
			jsFileWrite.write("\n\t\t\tvar sumStrData = new Array();");
			jsFileWrite.write("\n\t\t\tvar i=Number(sumStrArray.length);");
	 		jsFileWrite.write("\n\t\t\tsumStrData.push('#title');");
	 		jsFileWrite.write("\n\t\t\tfor(var j=1;j<i;j++)");
	 		jsFileWrite.write("\n\t\t\t{");
		 	jsFileWrite.write("\n\t\t\tsumStrData.push(sumStrArray[j]);");
	 		jsFileWrite.write("\n\t\t\t}");
	 		jsFileWrite.write("\n\t\t\tvar colcnt=getColumnNo(tableObject,colnm);");
			jsFileWrite.write("\n\t\t\ttableObject.groupBy(colcnt,sumStrData);");
			jsFileWrite.write("\n\t\t}");*/
			jsFileWrite.write("\n\t\tdocument.getElementById('fetchdata').disabled=true;");
			jsFileWrite.write("\n\t\tdocument.getElementById('fetchdata').className='disabled';");
			jsFileWrite.write("\n\t}");
			jsFileWrite.write("\n\telse");
			jsFileWrite.write("\n\t{");
			jsFileWrite.write("\n\t\talert('Data Not Found')");
			jsFileWrite.write("\n\t}");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction setColumnLabels(colLblQry)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\tnewExecuteQuery('test','test','jsplib/exeLoadData.jsp','n',moduleName,'master',colLblQry);");
			jsFileWrite.write("\n\tgetResultData=getResultData+',';");
			jsFileWrite.write("\n\tvar colDetails=getResultData.split('),');");
			jsFileWrite.write("\n\tfor(var colCnt=0;colCnt<colDetails.length;colCnt++)");
			jsFileWrite.write("\n\t{");
			jsFileWrite.write("\n\t\tvar propertyList=colDetails[colCnt].split(',');");
			jsFileWrite.write("\n\t\tvar columnId='';");
			jsFileWrite.write("\n\t\tfor(var propCnt=0;propCnt<propertyList.length;propCnt++)");
			jsFileWrite.write("\n\t\t{");
		    jsFileWrite.write("\n\t\t\tvar propertyValue=propertyList[propCnt].split('=');");
		    jsFileWrite.write("\n\t\t\tvar propertyName=propertyValue[0].toLowerCase();");
		    jsFileWrite.write("\n\t\t\tpropertyName=trim(propertyName);");
		    jsFileWrite.write("\n\t\t\tpropertyValue=propertyValue[1];");
		    jsFileWrite.write("\n\t\t\tpropertyValue=propertyValue.replace(')','');");
		    jsFileWrite.write("\n\t\t\tpropertyValue=trim(propertyValue);");
			jsFileWrite.write("\n\t\t\tif(propCnt==0) // column id");
			jsFileWrite.write("\n\t\t\t{");
			jsFileWrite.write("\n\t\t\t\tcolumnId=propertyName.split('(');");
			jsFileWrite.write("\n\t\t\t\tpropertyName=columnId[1];");
			jsFileWrite.write("\n\t\t\t\tcolumnId=trim(columnId[0]);");
			jsFileWrite.write("\n\t\t\t}");
			jsFileWrite.write("\n\t\t\tif(propertyName=='ft') // column title");
			jsFileWrite.write("\n\t\t\t{");
			jsFileWrite.write("\n\t\t\t\ttableObject.setColLabel(getColumnNo(tableObject,columnId),propertyValue);");
			jsFileWrite.write("\n\t\t\t}");
			jsFileWrite.write("\n\t\t\telse if(propertyName=='st') // second level column title");
			jsFileWrite.write("\n\t\t\t{");
			jsFileWrite.write("\n\t\t\t\ttableObject.setColLabel(getColumnNo(tableObject,columnId),propertyValue,1);");
			jsFileWrite.write("\n\t\t\t}");
			jsFileWrite.write("\n\t\t\telse if(propertyName=='w') // column width");
			jsFileWrite.write("\n\t\t\t{");;
			jsFileWrite.write("\n\t\t\t\tsetPropertyValue(bean[1],columnId,'display_width',propertyValue);");
			jsFileWrite.write("\n\t\t\t}");
			jsFileWrite.write("\n\t\t\telse if(propertyName=='a') // column align;");
			jsFileWrite.write("\n\t\t\t{");
			jsFileWrite.write("\n\t\t\t\tsetPropertyValue(bean[1],columnId,'justify',propertyValue);");
			jsFileWrite.write("\n\t\t\t}");
			jsFileWrite.write("\n\t\t\telse if(propertyName=='s') // column split");
			jsFileWrite.write("\n\t\t\t{");
			jsFileWrite.write("\n\t\t\t\tif(propertyValue=='y')");
			jsFileWrite.write("\n\t\t\t\t{");
			jsFileWrite.write("\n\t\t\t\t\ttableObject.splitAt(getColumnNo(tableObject,columnId));");
			jsFileWrite.write("\n\t\t\t\t}");
			jsFileWrite.write("\n\t\t\t}");
			jsFileWrite.write("\n\t\t\telse if(propertyName=='l') // column type link");
			jsFileWrite.write("\n\t\t\t{");
			jsFileWrite.write("\n\t\t\t\tsetPropertyValue(bean[1],columnId,'column_type','link');");
			jsFileWrite.write("\n\t\t\t\tdocument.getElementById('columnlink').value=document.getElementById('columnlink').value+columnId+'('+propertyValue+'),';");
			jsFileWrite.write("\n\t\t\t}");
			jsFileWrite.write("\n\t\t}//end for(var propCnt=0;proCnt<propertList.length;propCnt++)");
			jsFileWrite.write("\n\t}//end for(var colCnt=0;colCnt<colDetails.length;colCnt++)");
			jsFileWrite.write("\n}");
			jsFileWrite.close();
		}
     catch(Exception e)
       {
		   jsStr="N";
           throw new Exception(" createJs Not Done ==> "+e.toString());
       }
   	//System.out.println("\n End createJs ");
	return jsStr;
   }
public static FileWriter createExtraJs(FileWriter jsFileWrite) throws Exception
   {
			jsFileWrite.write("\nfunction befProgLoadExtra()");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\t return true;");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction aftProgLoadExtra()");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\t return true;");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction befFieldFocusExtra(currentObject)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\t return true;");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction aftFieldFocusExtra(currentObject)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\t return true;");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction befFieldBlurExtra(currentObject)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\t return true;");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction aftFieldBlurExtra(currentObject)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\t return true;");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction befPreValidationExtra(gridobj,rowno,colno,colnm,colval)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\treturn true; ");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction aftPreValidationExtra(gridobj,rowno,colno,colnm,colval)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\treturn true; ");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction befCellValidationExtra(gridobj,rowno,colno,colnm,colval)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\treturn true; ");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction aftCellValidationExtra(gridobj,rowno,colno,colnm,colval)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\treturn true; ");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction befRowSelectedExtra(id)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\treturn true; ");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction aftRowSelectedExtra(id)");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\treturn true; ");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction befSaveExtra()");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\treturn true; ");
			jsFileWrite.write("\n}");
			jsFileWrite.write("\nfunction aftSaveExtra()");
			jsFileWrite.write("\n{");
			jsFileWrite.write("\n\treturn true; ");
			jsFileWrite.write("\n}");
			return jsFileWrite;
   }

   public static String createJsp() throws Exception
   {
       //System.out.println("\n Start createJsp = ");
	   String jspStr="Y";
	   PreparedStatement widthPs= null;
	   ResultSet widthRs=null;
	   PreparedStatement queryrept_prmtl1_genPs=null;
	   ResultSet queryrept_prmtl1_genRs=null;
	   try
	   {
		String fileName="";
		fileName=path+"/"+module+"/jspservlet/"+formId+".jsp";
		String widthQry="select sum(nvl(qrgc_colwidth,0)) qrgc_colwidth ";
		widthQry=widthQry+" from queryrept_grdcltl2_gen ";
		widthQry=widthQry+" where qrgc_prgid='"+queryCode+"'";
		widthQry=widthQry+" and  qrgc_module='"+module+"'";
		//System.out.println("\n in createJsp widthQry = "+widthQry);
		widthPs= conn.prepareStatement(widthQry);
		widthRs=widthPs.executeQuery();
		int divWidth=0;
		if(widthRs.next())
		{
			divWidth=widthRs.getInt(1);
		}
		if(divWidth>1000)
		{
			divWidth=1024;
		}

	    //System.out.println(" in  createJsp fileName="+fileName);
		File jspFile=new File(fileName);
		FileWriter jspFileWrite=new FileWriter(jspFile);
		jspFileWrite.write("<%@page contentType=\"text/html\" pageEncoding=\"UTF-8\"%>");
		jspFileWrite.write("\n<%");
		jspFileWrite.write("\ntry{");
		jspFileWrite.write("\nString path=(String)session.getAttribute(\"p_path\");");
		jspFileWrite.write("\nString textFile=commonClasses.createFormTextFile.writeFormTextFile(path+"+"\"/config/"+module+"/\",\""+formId+".xml\""+");");
		jspFileWrite.write("\n}catch(Exception e){System.out.println(e.toString());}");
		jspFileWrite.write("\n%>");
		jspFileWrite.write("\n<html>");
		jspFileWrite.write("\n\t<head>");
		//jspFileWrite.write("\n\t\t<meta http-equiv=\"Content-Type\" content=\"text/html; charset=iso-8859-1\">");
//		jspFileWrite.write("\n\t\t<meta http-equiv=\"X-UA-Compatible\" content=\"IE=edge\" />");
		jspFileWrite.write("\n\t\t<jsp:include page=\"../../jsplib/header_lib.jsp\"></jsp:include>");
		jspFileWrite.write("\n\t\t<link rel=\"stylesheet\" href=\"../../csslib/common.css\">");
		jspFileWrite.write("\n\t\t<script src=\"../js/"+formId+".js\"></script>");
		jspFileWrite.write("\n\t\t<script src=\"../js/"+formId+"_extra.js\"></script>");
		jspFileWrite.write("\n\t\t<title>"+queryTitle+"</title>");
		jspFileWrite.write("\n\t</head>");
		jspFileWrite.write("\n\t<body class=\"form_bgcolor\" onLoad=\"doOnProgramLoad()\">");
		jspFileWrite.write("\n\t\t<form name=\""+formId+"\" id=\""+formId+"\"method=\"post\" action=\"../../jsplib/commonSaveData.jsp\" accept-charset=\"UTF-8\">");
		jspFileWrite.write("\n\t\t\t<jsp:include page=\"../../jsplib/header_frm.jsp\" flush=\"false\"></jsp:include>");
		jspFileWrite.write("\n\t\t\t<br>");
		jspFileWrite.write("\n\t\t\t<br>");
	    jspFileWrite.write("\n\t\t\t<div  mode=\"top\" id=\"a_tabbar\" oninit=\"onTabInt()\"  tabheight=\"35\" tabstyle=\"modern\" class=\"dhtmlxTabBar\" imgpath=\"../../jslib/dhtmlxSuite_v44_pro/codebase/imgs/\"   style=\"width:100%; height:70%;\" >");
		 jspFileWrite.write("\n\t\t\t<div id=\"queryParameter\" name=\"Query Parameter\" style=\"height:100%\" class=\"form_bgcolor\"> ");
		jspFileWrite.write("\n\t\t\t\t<center>");
		jspFileWrite.write("\n\t\t\t<br>");
		jspFileWrite.write("\n\t\t\t<table align=\"center\">");

		//System.out.println("\n in createJsp queryrept_prmtl1_gen= "+queryrept_prmtl1_gen);
		queryrept_prmtl1_genPs= conn.prepareStatement(queryrept_prmtl1_gen);
		queryrept_prmtl1_genRs=queryrept_prmtl1_genPs.executeQuery();
		while(queryrept_prmtl1_genRs.next())
		{
			String qrpm_prmid=queryrept_prmtl1_genRs.getString(1);
			String qrpm_prmtitle=queryrept_prmtl1_genRs.getString(2);
			String qrpm_colenabled=queryrept_prmtl1_genRs.getString(5).toLowerCase();
			String qrpm_listitemvalue=queryrept_prmtl1_genRs.getString(29);
			String qrpm_listitemlabel=queryrept_prmtl1_genRs.getString(30);
			String qrpm_popquery=queryrept_prmtl1_genRs.getString(31);
			jspFileWrite.write("\n\t\t\t\t<tr class=\"for_tabledata_left\">");
			jspFileWrite.write("\n\t\t\t\t\t<td class=\"for_tabledata_right\">");
			if(qrpm_listitemvalue.equals("`") && qrpm_popquery.equals("`"))
			{
				if(qrpm_colenabled.equals("y"))
				{
					jspFileWrite.write("\n\t\t\t\t\t<label id='lbl_"+qrpm_prmid+"'>"+qrpm_prmtitle+"</label>");
					jspFileWrite.write("\n\t\t\t\t\t<input name='"+qrpm_prmid+"' id='"+qrpm_prmid+"' type='text'  onFocus='doOnFieldFocus(this)' onBlur='doOnFieldBlur(this)' class='nmordesc_property'>");
				}
				else
				{
					jspFileWrite.write("\n\t\t\t\t\t<input name='"+qrpm_prmid+"' id='"+qrpm_prmid+"' type='text'  class='nmordesc_property'");
					jspFileWrite.write(" style='display:none' >");
				}
			}
			else
			{
					jspFileWrite.write("\n\t\t\t\t\t<label id='lbl_"+qrpm_prmid+"'>"+qrpm_prmtitle+"</label>");
					jspFileWrite.write("\n\t\t\t\t\t<select name='"+qrpm_prmid+"' id='"+qrpm_prmid+"' onFocus='doOnFieldFocus(this)' onBlur='doOnFieldBlur(this)' class='nmordesc_property'>");
					if(qrpm_popquery.equals("`") && (!qrpm_listitemvalue.equals("`") && !qrpm_listitemlabel.equals("`")))
					{
						String listValueArray[]=qrpm_listitemvalue.split(",");
						String listLabelArray[]=qrpm_listitemlabel.split(",");
						for(int lstcnt=0;lstcnt<listValueArray.length;lstcnt++)
						{
							jspFileWrite.write("\n\t\t\t\t\t<option value='"+listValueArray[lstcnt]+"'>"+listLabelArray[lstcnt]+"</option>");
						}
					}
					jspFileWrite.write("\n\t\t\t\t\t</select>");

			}
			jspFileWrite.write("\n\t\t\t\t\t</td>");
			jspFileWrite.write("\n\t\t\t\t</tr>");
		}
		//jspFileWrite.write("\n\t\t\t\t<tr>");
		//jspFileWrite.write("\n\t\t\t\t\t<td class=\"for_tabledata_right\">");
		//jspFileWrite.write("\n\t\t\t\t\t<label id='lbl_prm_groupby'>Group By</label>");
		//jspFileWrite.write("\n\t\t\t\t\t<select name=\"prm_groupby\" id=\"prm_groupby\" class=\"nmordesc_property\" onFocus=\"doOnFieldFocus(this)\" onBlur=\"doOnFieldBlur(this)\">");
		//jspFileWrite.write("\n\t\t\t\t\t</select>");
		//jspFileWrite.write("\n\t\t\t\t\t</td>");
		//jspFileWrite.write("\n\t\t\t\t</tr>");
		jspFileWrite.write("\n\t\t\t\t</table>");
		jspFileWrite.write("\n\t\t\t<table align=\"center\">");
		jspFileWrite.write("\n\t\t\t\t<tr>");
		jspFileWrite.write("\n\t\t\t\t\t<td class=\"for_tabledata_center\">");
		jspFileWrite.write("\n\t\t\t\t\t<input name=\"fetchdata\" id=\"fetchdata\" type=\"button\" Value=\"Fetch Data\" class=\"for_smallbutton\" onFocus=\"doOnFieldFocus(this)\" onBlur=\"doOnFieldBlur(this)\" onClick=\"fetchData()\">");
		jspFileWrite.write("\n\t\t\t\t\t<input name='queryCode' id='queryCode' type='hidden' Value='"+queryCode+"'>");
		jspFileWrite.write("\n\t\t\t\t\t<input name='module' id='module' type='hidden' Value='"+module+"'>");
		jspFileWrite.write("\n\t\t\t\t\t<input name='columnlink' id='columnlink' type='hidden'>");
		jspFileWrite.write("\n\t\t\t\t\t</td>");
		jspFileWrite.write("\n\t\t\t\t</tr>");
		jspFileWrite.write("\n\t\t\t\t</table>");
		jspFileWrite.write("\n\t\t\t\t</center>");
		jspFileWrite.write("\n\t\t\t\t</div>");
		jspFileWrite.write("\n\t\t\t\t<div id=\"dataForm\" name=\"Data Form\" style=\"height:100%\" class=\"form_bgcolor\">");
		jspFileWrite.write("\n\t\t\t\t<center>");
		jspFileWrite.write("\n\t\t\t<br>");
		jspFileWrite.write("\n\t\t\t<br>");
		jspFileWrite.write("\n\t\t\t<table align=\"center\">");
		jspFileWrite.write("\n\t\t\t\t<tr>");
		jspFileWrite.write("\n\t\t\t\t\t<td>");
		jspFileWrite.write("\n\t\t\t\t\t<div id='query_table' name='query_table' style='width:"+divWidth+"px; height:350px\' >");
		jspFileWrite.write("\n\t\t\t\t\t</div>");
		jspFileWrite.write("\n\t\t\t\t\t</td>");
		jspFileWrite.write("\n\t\t\t\t</tr>");
		jspFileWrite.write("\n\t\t\t\t\t</table>");
		jspFileWrite.write("\n\t\t\t<table align=\"center\">");
		jspFileWrite.write("\n\t\t\t\t<tr>");
		jspFileWrite.write("\n\t\t\t\t\t<td>");
		jspFileWrite.write("\n\t\t\t\t\t<div id='query_table_PagingArea' name='query_table_PagingArea' style='width:"+divWidth+"px;'>");
		jspFileWrite.write("\n\t\t\t\t\t</div>");
		jspFileWrite.write("\n\t\t\t\t\t</td>");
		jspFileWrite.write("\n\t\t\t\t</tr>");
		jspFileWrite.write("\n\t\t\t\t</table>");
		jspFileWrite.write("\n\t\t\t</center>");
		jspFileWrite.write("\n\t\t\t</div>");
		jspFileWrite.write("\n\t\t</div>");
		jspFileWrite.write("\n\t\t\t<jsp:include page=\"../../jsplib/footer_frm.jsp\" flush=\"false\"></jsp:include>");
		jspFileWrite.write("\n\t\t<table id=\"hidden_tab\" name=\"hidden_tab\">");
		jspFileWrite.write("\n\t\t</table>");
		jspFileWrite.write("\n\t\t</form>");
		jspFileWrite.write("\n\t</body>");
		jspFileWrite.write("\n\t</html>");
		jspFileWrite.close();
		}
     catch(Exception e)
       {
		   jspStr="N";
           throw new Exception(" createJsp Not Done ==> "+e.toString());
       }
     //System.out.println("\n End createJsp = ");
	   queryrept_prmtl1_genPs.close();
	   queryrept_prmtl1_genRs.close();
	   return jspStr;

   }

   public static String callCreateXml() throws Exception
   {
     //System.out.println("\n Start callCreateXml = ");
	String xmlStr="Y";
	PreparedStatement queryrept_prmtl1_genPs=null;
	ResultSet queryrept_prmtl1_genRs=null;
	PreparedStatement queryrept_grdcltl2_genPs=null;
	ResultSet queryrept_grdcltl2_genRs=null;
    PreparedStatement dummymasterPs= null;
	ResultSet dummymasterRs=null;
    PreparedStatement dummyPs_1= null;
	ResultSet dummyRs_1=null;
    PreparedStatement dummyPs_2= null;
	ResultSet dummyRs_2=null;
    PreparedStatement program_mst_genQueryPs= null;
	ResultSet program_mst_genQueryRs=null;
	try
	{
		String fileName=path+"config/"+module+"/";
		fileName=fileName+formId+".xml";
		//System.out.println("\n in callCreateXml fileName = "+fileName);
		File xmlFile=new File(fileName);
		//System.out.println("\n in callCreateXml xmlFile = "+xmlFile);
		FileWriter xmlFileWrite=new FileWriter(xmlFile);


		xmlFileWrite.write("<?xml version=\"1.0\" encoding=\"iso-8859-1\"?>");
		xmlFileWrite.write("\n<form>");
		xmlFileWrite.write("\n\t<framework_version>1</framework_version>");
		xmlFileWrite.write("\n\t<tree>`</tree>");
		xmlFileWrite.write("\n\t<title>"+queryTitle+"</title>");

     	//System.out.println("\n in callCreateXml queryrept_prmtl1_gen = "+queryrept_prmtl1_gen);

		queryrept_prmtl1_genPs= conn.prepareStatement(queryrept_prmtl1_gen);
		queryrept_prmtl1_genRs=queryrept_prmtl1_genPs.executeQuery();
		int fieldCnt=1;
		parameterCount=0;
		xmlFileWrite=createXml(queryrept_prmtl1_genRs,xmlFileWrite,fieldCnt);
	   	if(parameterCount==0)
	   	{
			fieldCnt=1;
		}
		else
		{
			fieldCnt=2;
		}
		//dummymasterPs= conn.prepareStatement(dummymaster);
		//dummymasterRs=dummymasterPs.executeQuery();
		//xmlFileWrite=createXml(dummymasterRs,xmlFileWrite,fieldCnt);
		xmlFileWrite.write("\n\t\t</fields>");
		xmlFileWrite.write("\n</table>");
     	//System.out.println("\n in callCreateXml queryrept_grdcltl2_gen = "+queryrept_grdcltl2_gen);
     	fieldCnt=1;
		queryrept_grdcltl2_genPs= conn.prepareStatement(queryrept_grdcltl2_gen);
		queryrept_grdcltl2_genRs=queryrept_grdcltl2_genPs.executeQuery();
		xmlFileWrite=createXml(queryrept_grdcltl2_genRs,xmlFileWrite,fieldCnt);
		fieldCnt=2;

		dummyPs_1= conn.prepareStatement(dummydetail);
		dummyRs_1=dummyPs_1.executeQuery();
		xmlFileWrite=createXml(dummyRs_1,xmlFileWrite,fieldCnt);
		dummyPs_1.close();
		dummyRs_1.close();

		fieldCnt=2;
		dummyPs_2= conn.prepareStatement(dummydetail);
		dummyRs_2=dummyPs_2.executeQuery();
		xmlFileWrite=createXml(dummyRs_2,xmlFileWrite,fieldCnt);
		xmlFileWrite.write("\n\t\t</fields>");
		xmlFileWrite.write("\n</table>");

		dummyPs_2.close();
		dummyRs_2.close();

		xmlFileWrite.write("\n</form>");
		xmlFileWrite.close();

 		String program_mst_genQuery="select count(1) from program_mst_gen where prgh_code='"+formId.toUpperCase()+"'";
		program_mst_genQueryPs= conn.prepareStatement(program_mst_genQuery);

		//System.out.println(" in  callCreateXml program_mst_genQuery ="+program_mst_genQuery);

		program_mst_genQueryRs=program_mst_genQueryPs.executeQuery();

 		String program_mst_genUpdIns="";
 		if(program_mst_genQueryRs.next())
 		{
			int prgCnt=program_mst_genQueryRs.getInt(1);
			System.out.println(" prgCnt "+prgCnt);
			if(prgCnt>0)
			{
				program_mst_genUpdIns="update program_mst_gen set prgh_title=('"+queryTitle+"')";
				program_mst_genUpdIns=program_mst_genUpdIns+",prgh_desc=initcap('"+queryTitle+"')";
				program_mst_genUpdIns=program_mst_genUpdIns+",prgh_progfilename='"+formId+".jsp'";
				program_mst_genUpdIns=program_mst_genUpdIns+" where prgh_code='"+formId.toUpperCase()+"'";
			}
			else
			{
				program_mst_genUpdIns="insert into program_mst_gen (prgh_type,prgh_module,prgh_code,prgh_title,prgh_desc,";
				program_mst_genUpdIns=program_mst_genUpdIns+"prgh_progfilename,prgh_entby,prgh_entdt,";
				program_mst_genUpdIns=program_mst_genUpdIns+"prgh_authby,prgh_authdt,prgh_status )";
				program_mst_genUpdIns=program_mst_genUpdIns+"values('Q','MAN','"+formId.toUpperCase()+"',initcap('"+queryTitle+"'),";
				program_mst_genUpdIns=program_mst_genUpdIns+"initcap('"+queryTitle+"'),'";
				program_mst_genUpdIns=program_mst_genUpdIns+formId+".jsp',";
				program_mst_genUpdIns=program_mst_genUpdIns+"'LIST',trunc(sysdate),'LIST',trunc(sysdate),'A')";
			}
		}
		System.out.println(" in  callCreateXml program_mst_genUpdIns ="+program_mst_genUpdIns);
		PreparedStatement program_mst_genUpdInsPs= conn.prepareStatement(program_mst_genUpdIns);
		program_mst_genUpdInsPs.executeUpdate();
		conn.commit();
		}
     catch(Exception e)
       {
		   xmlStr="N";
           throw new Exception(" callCreateXml Not Done ==> "+e.toString());
       }
    //System.out.println("\n End callCreateXml = ");
	queryrept_prmtl1_genPs.close();
	queryrept_prmtl1_genRs.close();
	queryrept_grdcltl2_genPs.close();
	queryrept_grdcltl2_genRs.close();
	program_mst_genQueryPs.close();
	program_mst_genQueryRs.close();
	return xmlStr;
   }

   public static FileWriter createXml(ResultSet rs,FileWriter xmlFileWrite,int fieldCnt) throws Exception
   {
     //System.out.println("\n Start createXml = ");
	try
	{
		while(rs.next())
		{
			parameterCount=2;
			String colnm=rs.getString(1).toLowerCase();
			String coltitle=rs.getString(2);
			String qrpm_colspan=rs.getString(32);
			if(qrpm_colspan.indexOf("(")!=-1)
			{
				rs.next();
				colnm=rs.getString(1).toLowerCase();
				coltitle=coltitle+"#"+rs.getString(2);
			}
			if(qrpm_colspan.indexOf(".")!=-1)
			{
				coltitle=coltitle+"#cspan";
			}
			String datatype=rs.getString(3).toLowerCase();
			String align=rs.getString(4);
			String enable=rs.getString(5);
			enable=enable.equals("`")?"n":"y";
			String maxval=rs.getString(6);
			String minval=rs.getString(7);
			String maxwidth=rs.getString(8);
			String colcase=rs.getString(9).toLowerCase();
			String req=rs.getString(10).toLowerCase();
			String inival=rs.getString(11);
			String iscodefield=rs.getString(12).toLowerCase();
			String notallowchar=rs.getString(13);
			String seprtvalfun=rs.getString(14);
			String lovreqd=rs.getString(15).toLowerCase();
			String lovname=rs.getString(16);
			String lovquery=rs.getString(17);
			String lovcolmap=rs.getString(18).toLowerCase();
			String copyvalfrm=rs.getString(19);
			String fieldqry=rs.getString(20);
			String link=rs.getString(21);
			String colsplitat=rs.getString(22);
			String colapplto=rs.getString(23);
			String aggregatefun=rs.getString(25);
			String tabletype=rs.getString(26);
			String tableid=rs.getString(27);
			String colwidth=rs.getString(28);
			String qrpm_listitemvalue=rs.getString(29);
			String qrpm_listitemlabel=rs.getString(30);
			String qrpm_popquery=rs.getString(31);
			String reqIntbl="`";
			if(!fieldqry.equals("`"))
			{
				reqIntbl="y";
			}

			if(fieldCnt==1)
			{
				xmlFileWrite.write("\n\t<table id=\""+tableid+"\">");
				xmlFileWrite.write("\n\t<type>"+tabletype+"</type>");
				xmlFileWrite.write("\n\t<query>`</query>");
				xmlFileWrite.write("\n\t<database_block>n</database_block>");
				xmlFileWrite.write("\n\t<primary_key_fields>`</primary_key_fields>");
				xmlFileWrite.write("\n\t<foreign_key_fields>`</foreign_key_fields>");
				xmlFileWrite.write("\n\t<autoAddNewRow>n</autoAddNewRow>");
				xmlFileWrite.write("\n\t<deleteAllow>n</deleteAllow>");
				xmlFileWrite.write("\n\t<deleteValidateQuery>`</deleteValidateQuery>");
				xmlFileWrite.write("\n\t<modifyValidateQuery>`</modifyValidateQuery>");
				xmlFileWrite.write("\n\t<exportDataToPdf>n</exportDataToPdf>");
				xmlFileWrite.write("\n\t<exportDataToExcel>y</exportDataToExcel>");
				xmlFileWrite.write("\n\t<attachFilter>y</attachFilter>");
				xmlFileWrite.write("\n\t<attachSearch>n</attachSearch>");
				xmlFileWrite.write("\n\t<sortAllow>y</sortAllow>");
				xmlFileWrite.write("\n\t<enablePaging>y</enablePaging>");
				xmlFileWrite.write("\n\t<fields>");
			}
			fieldCnt++;
			xmlFileWrite.write("\n\t\t<field id=\""+colnm+"\">");
			xmlFileWrite.write("\n\t\t\t<fieldquery>"+fieldqry+"</fieldquery>");
			xmlFileWrite.write("\n\t\t\t<fieldquery_map>"+colnm+"</fieldquery_map>");
			qrpm_popquery=qrpm_popquery.replaceAll(":","%");
			xmlFileWrite.write("\n\t\t\t<populateQuery>"+qrpm_popquery+"</populateQuery>");
			xmlFileWrite.write("\n\t\t\t<mapToField>`</mapToField>");
			xmlFileWrite.write("\n\t\t\t<divObject>`</divObject>");
			xmlFileWrite.write("\n\t\t\t<prompt_id>"+"lbl_"+colnm+"</prompt_id>");
			xmlFileWrite.write("\n\t\t\t<prompt>"+coltitle+"</prompt>");
			xmlFileWrite.write("\n\t\t\t<localePromptId>`</localePromptId>");
			xmlFileWrite.write("\n\t\t\t<database>n</database>");
			xmlFileWrite.write("\n\t\t\t<column_nm>"+colnm+"</column_nm>");
			xmlFileWrite.write("\n\t\t\t<datatype>"+datatype+"</datatype>");
			xmlFileWrite.write("\n\t\t\t<justify>"+align+"</justify>");
			xmlFileWrite.write("\n\t\t\t<case_restriction>"+colcase+"</case_restriction>");
			xmlFileWrite.write("\n\t\t\t<enabled>"+enable+"</enabled>");
			xmlFileWrite.write("\n\t\t\t<visible>"+enable+"</visible>");
			xmlFileWrite.write("\n\t\t\t<min_length>`</min_length>");
			xmlFileWrite.write("\n\t\t\t<max_length>"+maxwidth+"</max_length>");
			xmlFileWrite.write("\n\t\t\t<lowest_value>"+minval+"</lowest_value>");
			xmlFileWrite.write("\n\t\t\t<highest_value>"+maxval+"</highest_value>");
			xmlFileWrite.write("\n\t\t\t<required>"+req+"</required>");
			if(datatype.equals("date"))
			{
				xmlFileWrite.write("\n\t\t\t<format_mask>dd/mm/yyyy</format_mask>");
			}
			else
			{
				xmlFileWrite.write("\n\t\t\t<format_mask>`</format_mask>");
			}
			xmlFileWrite.write("\n\t\t\t<initial_value>"+inival+"</initial_value>");
			xmlFileWrite.write("\n\t\t\t<isa_code_field>"+iscodefield+"</isa_code_field>");
			xmlFileWrite.write("\n\t\t\t<not_allowed_char>"+notallowchar+"</not_allowed_char>");
			xmlFileWrite.write("\n\t\t\t<lovname>"+lovname+"</lovname>");
			xmlFileWrite.write("\n\t\t\t<lovqry>"+lovquery+"</lovqry>");
			xmlFileWrite.write("\n\t\t\t<column_mapping>"+lovcolmap+"</column_mapping>");
			xmlFileWrite.write("\n\t\t\t<lovreqd>"+lovreqd+"</lovreqd>");
			xmlFileWrite.write("\n\t\t\t<required_in_table>"+reqIntbl+"</required_in_table>");
			if(link.equals("`"))
			{
				xmlFileWrite.write("\n\t\t\t<column_type>ro</column_type>");
			}
			else
			{
				xmlFileWrite.write("\n\t\t\t<column_type>link</column_type>");
			}

			xmlFileWrite.write("\n\t\t\t<combo_value_prompts>`</combo_value_prompts>");
			xmlFileWrite.write("\n\t\t\t<display_width>"+colwidth+"</display_width>");
			xmlFileWrite.write("\n\t\t\t<save_required>n</save_required>");
			xmlFileWrite.write("\n\t\t\t<copy_value_from>"+copyvalfrm+"</copy_value_from>");
			xmlFileWrite.write("\n\t\t\t<hint>"+coltitle+"</hint>");
			xmlFileWrite.write("\n\t\t</field>");
		}
	 }
     catch(Exception e)
       {
		   xmlStr="N";
           throw new Exception(" createXml Not Done ==> "+e.toString());
       }
    //System.out.println("\n End createXml = ");
	return xmlFileWrite;
   }


}