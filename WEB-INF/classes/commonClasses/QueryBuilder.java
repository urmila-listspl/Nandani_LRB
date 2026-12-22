// Java Document
package commonClasses;
import java.sql.*;
import java.io.*;
import commonClasses.dbEnginePack.*;

public class QueryBuilder
{
	public static String qryCode="";
	public static String rtStr="";
	public static String path="";
	public static String sId="";
	public static Connection cn=null;
	public static String colId="";
	public static String qryStr="";
	public static String bsurl1 = "";
	public static String qryHdrString = "";
	public static String queryOrReport = "";
	public static String gridHeader ="";
	public static String prmList = "";
	static File fn=null;
	static FileWriter fw=null;
	public static ResultSet idNmRs=null;
	public static String module="";
	public static String str[]={"qlnq_qryseq","qlnq_selectquery","qlnq_fromresult","qlnq_toresult","qlnq_linkqurey"};
	public static String strval[]=new String[5];

 public static String fetchBuildQry(String moduleNm,String queryCode,String queryOrReportPr,Connection conn,String spath,String Sessionid,String bsurl)throws Exception
	{
		//System.out.println("============Start Query Builder=============");
		try
		{
			module=moduleNm;
			cn = conn;
			sId = Sessionid;
			path = spath;
			bsurl1 = bsurl;
			qryCode = queryCode;
			queryOrReport=queryOrReportPr;
			qryHdrString = "select qrdf_prgid,qrdf_desc,qrdf_filename,qrdf_linkedqry,qrdf_expdata,qrdf_prmappl,qrdf_dbprocwithprm,qrdf_qrytoexecute,qrdf_qrytorept,qrdf_where,qrdf_orderby  from queryrept_defmst_gen where qrdf_prgid= '"+qryCode+"' and qrdf_module= '"+module+"'";
			rtStr = createNewXml();
		}
		catch(Exception e)
		{
			System.out.println("Exception Occured in fetchBuildQry :-"+e);
		}

		return rtStr;
	}
	public static String createNewXml() throws Exception
	{
		//System.out.println("----In createNewXml-----");
		String xmlName = "";
		String fileNm = "";
		//System.out.println("path--"+path);
		if (queryOrReport.equals("Q"))
		  fileNm=path+"QUERY//"+module+"//"+qryCode+".xml";
        else
          fileNm=path+"REPORT//"+module+"//"+qryCode+".xml";
		String tempXml=qryCode+".xml";
		//System.out.println("fileNm--"+fileNm);
		try
		{
			File fn = new File(fileNm);
			boolean ifpresent = fn.exists();
			boolean ifdeleted ;
			while(ifpresent)
			{
				ifdeleted = fn.delete();
				if(!ifdeleted)
				{
					ifpresent = fn.exists();
				}
				else
				{
					break;
				}
			}
			fw=new FileWriter(fn);
			//System.out.println(queryOrReport+ " queryOrReport "+fileNm);
			//Header Section
			if (queryOrReport.equals("Q"))
				call_newXmlhdr_fn();
			//Parameter Table Section
			if (queryOrReport.equals("R"))
			{
				fw.write("<form>");
				fw.write("\n\t<title>"+qryCode+"</title>");
				call_prmLabels_fn();
			}
			//System.out.println(" in para mst  ");
			call_prmMaster_fn();
			//Grid Table Section
			if (queryOrReport.equals("Q"))
			{
				//System.out.println(" in col grid mst  ");
			   call_gridTable_fn();
			   //System.out.println(" in link mst  ");
			   call_linkquerygridTable_fn();
			   //System.out.println(" out link mst  ");
			}
			fw.write("\n</form>");
			fw.close();
		}
		catch(Exception e)
		{
			System.out.println("Exception Occured in createNewXml :-"+e);
		}
		return tempXml;
	}
	public static void call_newXmlhdr_fn() throws Exception
	{
			//System.out.println("in call_newXmlhdr_fn ---"+qryHdrString+"----");
			PreparedStatement ps = cn.prepareStatement(qryHdrString);
			ResultSet rsHdr = ps.executeQuery();
			//ResultSetMetaData rsMdataHdr = rsHdr.getMetaData();
			//System.out.println(rsHdr.getString(1)+"----Hdr Result-----");
		try
		{
			while (rsHdr.next())
			{
				fw.write("<form>");
				fw.write("\n\t<title>"+qryCode+"</title>");
				call_prmLabels_fn();
				fw.write("\n\t<gridlabels id='gridbox1'>");
				gridHeader = "select qrgc_colid,qrgc_colnm,qrgc_coltype,qrgc_colalign from queryrept_grdcltl2_gen where qrgc_prgid= '"+qryCode+"' and qrgc_module= '"+module+"' order by qrgc_coldispseq" ;

				PreparedStatement grdPs = cn.prepareStatement(gridHeader);
				ResultSet rsGrdHead = grdPs.executeQuery();
				idNmRs = rsGrdHead;
				ResultSet tempSet = rsGrdHead;
				try
				{
					while(rsGrdHead.next())
					{
						fw.write(rsGrdHead.getString(2)+",");
					}

					fw.write(qryCode+","+"gridbox1"+"</gridlabels>");
					fw.write("\n\t<gridcolumns id='gridbox1'>");
					PreparedStatement grdPs1 = cn.prepareStatement(gridHeader);
					ResultSet rsGrdHead1 = grdPs.executeQuery();

					while(rsGrdHead1.next())
					{
						fw.write(rsGrdHead1.getString(1)+",");
					}
					fw.write(qryCode+","+"gridbox1"+"</gridcolumns>");
				}
				catch(Exception e)
				{
					//e.printStackTrace();
					System.out.println("Exception Occured in call_newXmlhdr_fn 1st :- "+e);
				}
			}
		}
		catch(Exception e)
		{
			System.out.println("Exception Occured in  call_newXmlhdr_fn 2ndst exeqry "+e);
		}

		   String linkquery = "select qlnq_qryseq,qlnq_selectquery,qlnq_fromresult,qlnq_toresult,qlnq_linkqurey from query_linkquery_gen where qlnq_module='"+module+"'  and qlnq_prgid='"+qryCode+"' order by qlnq_qryseq" ;
		   //System.out.println("linkquery:"+linkquery);
		  PreparedStatement pslink = cn.prepareStatement(linkquery);
		  ResultSet rslink = pslink.executeQuery();

		  try
		  {

			while (rslink.next())
			{
				String qryseq=rslink.getString(1);
				//System.out.println("qryseq:"+qryseq);
				String linkqry=rslink.getString(5);
		    	//System.out.println("linkqry:"+linkqry);

				fw.write("\n\t<gridlabels id='gridbox2_"+qryseq+"'>"+"qlnq_qryseq,qlnq_selectquery,qlnq_fromresult,qlnq_toresult,qlnq_linkqurey");
				fw.write(","+linkqry+"_"+qryseq+","+"gridbox2_"+qryseq+"</gridlabels>");

				fw.write("\n\t<gridcolumns id='gridbox2_"+qryseq+"'>"+"qlnq_qryseq,qlnq_selectquery,qlnq_fromresult,qlnq_toresult,qlnq_linkqurey");
				fw.write(","+linkqry+"_"+qryseq+","+"gridbox2_"+qryseq+"</gridcolumns>");
			}
		  }
		  catch(Exception e)
		{
			System.out.println("Exception Occured in  call_newXmlhdr_fn link exeqry "+e);
		}
	}
	public static void call_prmLabels_fn() throws Exception
	{
		//System.out.println("-------Starting Labels Tag------");
		String prmLbl = "select qrpm_prmid, qrpm_prmtitle from queryrept_prmtl1_gen where qrpm_prgid='"+qryCode+"' and qrpm_qryorrpt ='"+queryOrReport+"' and qrpm_module= '"+module+"' order by qrpm_dispseq"  ;
		PreparedStatement lblStmt = cn.prepareStatement(prmLbl);
		ResultSet prmRes = lblStmt.executeQuery();
		try
		{
			fw.write("\n\t<labels>");
			while(prmRes.next())
			{
				String prm_Id=prmRes.getString(1);
				fw.write("\n\t\t<label id='lbl_"+prm_Id+"_value'>"+prm_Id+" Value</label>");
			}
			fw.write("\n\t</labels>");
		}
		catch(Exception e)
		{
			System.out.println("Exception Occured in  Parameter Label Creation "+e);
		}

	}
	public static void call_prmMaster_fn() throws Exception
	{
		//System.out.println("-------Starting Parameter Table Tag------");
		fw.write("\n\t<table id='parameter_mst'>");
		fw.write("\n\t\t<type>"+"master"+"</type>");
		String prm_fld = "select qrpm_prmid, qrpm_prmtitle,nvl(qrpm_datatype,'`') qrpm_datatype,nvl(qrpm_fieldqry,'`') qrpm_fieldqry,";
		prm_fld = prm_fld+"qrpm_pstoothqry,nvl(qrpm_colnm,'`')  qrpm_colnm,nvl(qrpm_coljustify,'`') qrpm_coljustify,nvl(qrpm_colenabled,'`') qrpm_colenabled,";
		prm_fld = prm_fld+"nvl(qrpm_colmaxval,'`') qrpm_colmaxval,nvl(qrpm_colminval,'`') qrpm_colminval,nvl(qrpm_colmaxlength,'`') qrpm_colmaxlength,nvl(qrpm_caserestriction,'`') qrpm_caserestriction,";
		prm_fld = prm_fld+"nvl(qrpm_colreqd,'`') qrpm_colreqd,nvl(qrpm_colinitval,'`') qrpm_colinitval,nvl(qrpm_iscodefield,'`') qrpm_iscodefield,nvl(qrpm_notallowchar,'`') qrpm_notallowchar,";
		prm_fld = prm_fld+"nvl(qrpm_seprtvalfun,'`') qrpm_seprtvalfun,nvl(qrpm_lovreqd,'`') qrpm_lovreqd,nvl(qrpm_lovname,'`') qrpm_lovname,nvl(qrpm_lovqry,'`') qrpm_lovqry,nvl(qrpm_colmapping,'`') qrpm_colmapping,";
		prm_fld = prm_fld+"nvl(qrpm_copyvalfrm,'`') qrpm_copyvalfrm,nvl(qrpm_remark,'`') qrpm_remark from queryrept_prmtl1_gen where qrpm_prgid='"+qryCode+"' and qrpm_qryorrpt ='"+queryOrReport+"' order by qrpm_dispseq" ;

		String tab_qry = "select qrpm_prmid, qrpm_prmtitle,qrpm_datatype,qrpm_colinitval,qrpm_pstoothqry from queryrept_prmtl1_gen where qrpm_prgid='"+qryCode+"'and qrpm_qryorrpt ='"+queryOrReport+"' and qrpm_module= '"+module+"' order by qrpm_dispseq" ;
		fw.write("\n\t\t<query>"+tab_qry+"</query>");
		PreparedStatement prmPs = cn.prepareStatement(prm_fld);
		ResultSet fldRes = prmPs.executeQuery();
		try
		{
			fw.write("\n\t\t<fields>");
			while(fldRes.next())
			{
				String prmid = fldRes.getString(1);
				String prmnm = fldRes.getString(2);
				String prmtype = fldRes.getString(3);
				String prmfieldquery = fldRes.getString(4);
				String prmpasqry = fldRes.getString(5);
				String prmcolnm = fldRes.getString(6);
				String prmjstfy = fldRes.getString(7);
				String prmcolenabled = fldRes.getString(8);
				String prmmaxval = fldRes.getString(9);
				String prmminval = fldRes.getString(10);
				String prmmaxlen = fldRes.getString(11);
				String prmcase = fldRes.getString(12);
				String prmrqd = fldRes.getString(13);
				String prminitval = fldRes.getString(14);
				String prmiscode = fldRes.getString(15);
				String prmnotallwd = fldRes.getString(16);
				String prmsepfn = fldRes.getString(17);
				String prmlovrqd = fldRes.getString(18);
				String prmlovnm = fldRes.getString(19);
				String prmlovqry = fldRes.getString(20);
				String prmcolmap = fldRes.getString(21);
				String prmcopyfrm = fldRes.getString(22);
				fw.write("\n\t\t\t<field id='"+prmid+"_value'>");
				PreparedStatement prmPsFieldQry = cn.prepareStatement(prm_fld);
				ResultSet fldResFieldQry = prmPsFieldQry.executeQuery();
				int j=0;
				while(fldResFieldQry.next())
				{
					try
					{
						prmfieldquery = prmfieldquery.replaceAll(":"+fldResFieldQry.getString(1),"%"+(j+1)+" ");
						++j;
					}
					catch(Exception e)
					{
						System.out.println("Exception Occured Field Query "+e);
					}
				}
				fldResFieldQry.close();
				fw.write("\n\t\t\t\t<fieldquery>"+prmfieldquery+"</fieldquery>");
				fw.write("\n\t\t\t\t<column_nm>"+prmnm+"</column_nm>");
				fw.write("\n\t\t\t\t<database>y</database>");
				fw.write("\n\t\t\t\t<datatype>"+prmtype+"</datatype>");
				fw.write("\n\t\t\t\t<justify>"+prmjstfy+"</justify>");
				fw.write("\n\t\t\t\t<case_restriction>"+prmcase+"</case_restriction>");
				fw.write("\n\t\t\t\t<enabled>"+prmcolenabled+"</enabled>");
				fw.write("\n\t\t\t\t<max_length>"+prmmaxlen+"</max_length>");
				fw.write("\n\t\t\t\t<lowest_value>"+prmminval+"</lowest_value>");
				fw.write("\n\t\t\t\t<highest_value>"+prmmaxval+"</highest_value>");
				fw.write("\n\t\t\t\t<required>"+prmrqd+"</required>");
				fw.write("\n\t\t\t\t<format_mask>`</format_mask>");
				fw.write("\n\t\t\t\t<initial_value>"+prminitval+"</initial_value>");
				fw.write("\n\t\t\t\t<isa_code_field>"+prmiscode+"</isa_code_field>");
				fw.write("\n\t\t\t\t<not_allowed_char>"+prmnotallwd+"</not_allowed_char>");
				fw.write("\n\t\t\t\t<separate_validation_function>"+prmsepfn+"</separate_validation_function>");
				fw.write("\n\t\t\t\t<lovname>"+prmlovnm+"</lovname>");
				fw.write("\n\t\t\t\t<lovqry>"+prmlovqry+"</lovqry>");
				fw.write("\n\t\t\t\t<column_mapping>"+prmcolmap+"</column_mapping>");
				fw.write("\n\t\t\t\t<lovreqd>"+prmlovrqd+"</lovreqd>");
				fw.write("\n\t\t\t\t<primary_key>n</primary_key>");
				fw.write("\n\t\t\t\t<save_required>n</save_required>");
				fw.write("\n\t\t\t\t<copy_value_from>"+prmcopyfrm+"</copy_value_from>");
				fw.write("\n\t\t\t</field>");

			}
			fw.write("\n\t\t</fields>");
		}
		catch(Exception e)
		{
			System.out.println("Exception Occured In call_prmMaster_fn :-"+e);
		}
		fw.write("\n\t</table>");
	}
	public static void call_gridTable_fn() throws Exception
	{
		//System.out.println("-------Starting Grid Table Tag-------");
		fw.write("\n\t<table id='"+qryCode+"'>");
		fw.write("\n\t\t<type>"+"detail"+"</type>");
		PreparedStatement ps = cn.prepareStatement(qryHdrString);
		ResultSet rsHdr = ps.executeQuery();
		ResultSetMetaData rsMdataHdr = rsHdr.getMetaData();
		try
		{
			while(rsHdr.next())
			{
				prmList = "select qrpm_prgid, qrpm_prmid, qrpm_prmtitle from queryrept_prmtl1_gen where qrpm_prgid='"+qryCode+"' and qrpm_qryorrpt ='"+queryOrReport+"' and qrpm_module= '"+module+"' order by qrpm_dispseq" ;
				qryStr = rsHdr.getString(8);
				String whr_str = rsHdr.getString(10);
				if(rsHdr.wasNull())
					qryStr = qryStr;
				else
					qryStr = qryStr + " " + whr_str;

				String ord_str = rsHdr.getString(11);
				if(rsHdr.wasNull())
					qryStr = qryStr;
				else
					qryStr = qryStr + " " + ord_str;

				//System.out.println("qryStr-------> "+qryStr);
				PreparedStatement prmStmt = cn.prepareStatement(prmList);
				ResultSet prmRes = prmStmt.executeQuery();
				ResultSetMetaData rsMdataPrm = prmRes.getMetaData();
				try
				{
					int i=0;
					while(prmRes.next())
					{
						try
						{
							qryStr = qryStr.replaceAll(":"+prmRes.getString(2),"%"+(i+1)+" ");
							++i;
						}
						catch(Exception e)
						{
							System.out.println("Exception Occured in Parameter Replace :- "+e);
						}
						//System.out.println("After Assign values----->"+qryStr);

					}
					fw.write("\n\t\t<query>"+qryStr);
				}
				catch(Exception e)
				{
					System.out.println("Exception Occured in Preparing Qry String  "+e);
				}
			}
			fw.write("</query>");
		}
		catch(Exception e)
		{
			System.out.println("Exception Occured in  Detail Qry  "+e);
		}
		fw.write("\n\t\t<fields>");
		gridHeader = "select qrgc_colid,qrgc_colnm,qrgc_coltype,qrgc_colalign,decode(qrgc_aggregatefun,'A','avg','S','sum','M','min','X','max','C','count','`') qrgc_aggregatefun,qrgc_colwidth from queryrept_grdcltl2_gen where qrgc_prgid= '"+qryCode+"'  and qrgc_module= '"+module+"' order by qrgc_coldispseq" ;
		PreparedStatement ps3 = cn.prepareStatement(gridHeader);
		ResultSet fldNmId = ps3.executeQuery();

		try
		{
			while(fldNmId.next())
			{
				String colId	 = fldNmId.getString(1);
				String datatp	 = fldNmId.getString(3);
				String jstfy	 = fldNmId.getString(4);
				String sepvalfun = fldNmId.getString(5);
				String maxlen	 = fldNmId.getString(6);

				fw.write("\n\t\t\t<field id='"+colId+"'>");
				fw.write("\n\t\t\t\t<fieldquery>`</fieldquery>");
				fw.write("\n\t\t\t\t<column_nm>"+colId+"</column_nm>");
				fw.write("\n\t\t\t\t<database>n</database>");
				fw.write("\n\t\t\t\t<datatype>"+datatp+"</datatype>");
				fw.write("\n\t\t\t\t<justify>"+jstfy+"</justify>");
				fw.write("\n\t\t\t\t<case_restriction>`</case_restriction>");
				fw.write("\n\t\t\t\t<enabled>n</enabled>");
				fw.write("\n\t\t\t\t<max_length>"+maxlen+"</max_length>");
				fw.write("\n\t\t\t\t<lowest_value>`</lowest_value>");
				fw.write("\n\t\t\t\t<highest_value>`</highest_value>");
				fw.write("\n\t\t\t\t<required>`</required>");
				fw.write("\n\t\t\t\t<format_mask>`</format_mask>");
				fw.write("\n\t\t\t\t<initial_value>`</initial_value>");
				fw.write("\n\t\t\t\t<isa_code_field>`</isa_code_field>");
				fw.write("\n\t\t\t\t<not_allowed_char>`</not_allowed_char>");
				fw.write("\n\t\t\t\t<separate_validation_function>"+sepvalfun+"</separate_validation_function>");
				fw.write("\n\t\t\t\t<lovname>`</lovname>");
				fw.write("\n\t\t\t\t<lovqry>`</lovqry>");
				fw.write("\n\t\t\t\t<column_mapping>`</column_mapping>");
				fw.write("\n\t\t\t\t<lovreqd>n</lovreqd>");
				fw.write("\n\t\t\t\t<primary_key>n</primary_key>");
				fw.write("\n\t\t\t\t<save_required>n</save_required>");
				fw.write("\n\t\t\t\t<copy_value_from>`</copy_value_from>");
				fw.write("\n\t\t\t</field>");
			}
			String colId = qryCode;
			fw.write("\n\t\t\t<field id='"+colId+"'>");
			fw.write("\n\t\t\t\t<fieldquery>"+"`"+"</fieldquery>");
			fw.write("\n\t\t\t\t<column_nm>"+colId+"</column_nm>");
			fw.write("\n\t\t\t\t<database>n</database>");
			fw.write("\n\t\t\t\t<datatype>"+"varchar2"+"</datatype>");
			fw.write("\n\t\t\t\t<justify>"+"l"+"</justify>");
			fw.write("\n\t\t\t\t<case_restriction>`</case_restriction>");
			fw.write("\n\t\t\t\t<enabled>n</enabled>");
			fw.write("\n\t\t\t\t<max_length>`</max_length>");
			fw.write("\n\t\t\t\t<lowest_value>`</lowest_value>");
			fw.write("\n\t\t\t\t<highest_value>`</highest_value>");
			fw.write("\n\t\t\t\t<required>`</required>");
			fw.write("\n\t\t\t\t<format_mask>`</format_mask>");
			fw.write("\n\t\t\t\t<initial_value>`</initial_value>");
			fw.write("\n\t\t\t\t<isa_code_field>`</isa_code_field>");
			fw.write("\n\t\t\t\t<not_allowed_char>`</not_allowed_char>");
			fw.write("\n\t\t\t\t<separate_validation_function>`</separate_validation_function>");
			fw.write("\n\t\t\t\t<lovname>`</lovname>");
			fw.write("\n\t\t\t\t<lovqry>`</lovqry>");
			fw.write("\n\t\t\t\t<column_mapping>`</column_mapping>");
			fw.write("\n\t\t\t\t<lovreqd>n</lovreqd>");
			fw.write("\n\t\t\t\t<primary_key>n</primary_key>");
			fw.write("\n\t\t\t\t<save_required>n</save_required>");
			fw.write("\n\t\t\t\t<copy_value_from>`</copy_value_from>");
			fw.write("\n\t\t\t</field>");

			colId = "gridbox1";
			fw.write("\n\t\t\t<field id='"+colId+"'>");
			fw.write("\n\t\t\t\t<fieldquery>`</fieldquery>");
			fw.write("\n\t\t\t\t<column_nm>"+colId+"</column_nm>");
			fw.write("\n\t\t\t\t<database>n</database>");
			fw.write("\n\t\t\t\t<datatype>"+"varchar2"+"</datatype>");
			fw.write("\n\t\t\t\t<justify>"+"l"+"</justify>");
			fw.write("\n\t\t\t\t<case_restriction>`</case_restriction>");
			fw.write("\n\t\t\t\t<enabled>n</enabled>");
			fw.write("\n\t\t\t\t<max_length>`</max_length>");
			fw.write("\n\t\t\t\t<lowest_value>`</lowest_value>");
			fw.write("\n\t\t\t\t<highest_value>`</highest_value>");
			fw.write("\n\t\t\t\t<required>`</required>");
			fw.write("\n\t\t\t\t<format_mask>`</format_mask>");
			fw.write("\n\t\t\t\t<initial_value>`</initial_value>");
			fw.write("\n\t\t\t\t<isa_code_field>`</isa_code_field>");
			fw.write("\n\t\t\t\t<not_allowed_char>`</not_allowed_char>");
			fw.write("\n\t\t\t\t<separate_validation_function>`</separate_validation_function>");
			fw.write("\n\t\t\t\t<lovname>`</lovname>");
			fw.write("\n\t\t\t\t<lovqry>`</lovqry>");
			fw.write("\n\t\t\t\t<column_mapping>`</column_mapping>");
			fw.write("\n\t\t\t\t<lovreqd>n</lovreqd>");
			fw.write("\n\t\t\t\t<primary_key>n</primary_key>");
			fw.write("\n\t\t\t\t<save_required>n</save_required>");
			fw.write("\n\t\t\t\t<copy_value_from>`</copy_value_from>");
			fw.write("\n\t\t\t</field>");

			fw.write("\n\t\t</fields>");
			fw.write("\n\t</table>");

		}
		catch(Exception e)
		{
			System.out.println("Exception Occured in get id and Nm response   "+e);
			e.printStackTrace();
		}
	}
	public static void call_linkquerygridTable_fn() throws Exception
	{
		//System.out.println("-------Starting linked query Grid Table Tag-------");

		String linkquery = "select qlnq_qryseq,qlnq_selectquery,qlnq_fromresult,qlnq_toresult,qlnq_linkqurey from query_linkquery_gen where qlnq_module='"+module+"'  and qlnq_prgid='"+qryCode+"' order by qlnq_qryseq" ;
		PreparedStatement pslink = cn.prepareStatement(linkquery);
		ResultSet rslink = pslink.executeQuery();

		try
		{
			while(rslink.next())
			{
				//String qryseq=rslink.getString(1);
				//String linkqry=rslink.getString(5);

				for(int j=0;j<5;j++)
				{
					strval[j]=rslink.getString(j+1);
					if(rslink.wasNull())
						strval[j]="`";
				}
				/*strval[0]=rslink.getString(1);
				strval[1]=rslink.getString(2);
				strval[2]=rslink.getString(3);
				strval[3]=rslink.getString(4);
				strval[4]=rslink.getString(5);*/

				fw.write("\n\t<table id='"+strval[4]+"_"+strval[0]+"'>");
				fw.write("\n\t\t<type>"+"detail"+"</type>");
				fw.write("\n\t\t<query>`</query>");
				fw.write("\n\t\t<fields>");
				//System.out.println("str.length:"+str.length);
				for(int i=0;i<str.length;i++)
				{
					//String  colval=rslink.getString(i+1);
					//System.out.println("strval[i]:"+strval[i]+" str[i]:"+str[i]);
					String selectqry;
					fw.write("\n\t\t\t<field id='"+str[i]+"'>");
					//if(str[i].equals("") || str[i].equals("null") || str[i].equals(null))
					//		str[i]="`";
					if(str[i].equals("qlnq_selectquery"))
					{
						int idx=0;
						selectqry=strval[i];
						String paramqry="select qrpm_pstoothqry  from queryrept_prmtl1_gen where qrpm_module='"+module+"' and qrpm_prgid='"+qryCode+"' and qrpm_qryorrpt='Q' and qrpm_pstoothqry is not null order by qrpm_dispseq";
						PreparedStatement psparam = cn.prepareStatement(paramqry);
						ResultSet rsparam = psparam.executeQuery();
						try
						{
							while(rsparam.next())
							{
							    String paramname=rsparam.getString(1);
								if(selectqry.indexOf(paramname)!=-1)
								{
									selectqry=selectqry.replaceAll(":"+paramname,"%"+(idx+1)+" ");
									++idx;
								}
							}
						}
						catch(Exception e)
						{
							System.out.println("Exception Occured in parameter Qry  "+e);
						}

						String colqry="select qrgc_colpstoothqry from queryrept_grdcltl2_gen where qrgc_module='"+module+"' and qrgc_prgid='"+qryCode+"' and qrgc_colpstoothqry is not null order by qrgc_coldispseq";
						PreparedStatement pscol= cn.prepareStatement(colqry);
						ResultSet rscol = pscol.executeQuery();
						try
						{
							while(rscol.next())
							{
							    String colname=rscol.getString(1);
								if(selectqry.indexOf(colname)!=-1)
								{
									selectqry=selectqry.replaceAll(":"+colname,"%"+(idx+1)+" ");
									++idx;
								}
							}
						}
						catch(Exception e)
						{
							System.out.println("Exception Occured in column Qry  "+e);
						}
						fw.write("\n\t\t\t\t<fieldquery>"+selectqry+"</fieldquery>");
					}
					else
						fw.write("\n\t\t\t\t<fieldquery>`</fieldquery>");
					fw.write("\n\t\t\t\t<column_nm>"+str[i]+"</column_nm>");
					fw.write("\n\t\t\t\t<database>n</database>");
					fw.write("\n\t\t\t\t<datatype>`</datatype>");
					fw.write("\n\t\t\t\t<justify>`</justify>");
					fw.write("\n\t\t\t\t<case_restriction>`</case_restriction>");
					fw.write("\n\t\t\t\t<enabled>n</enabled>");
					fw.write("\n\t\t\t\t<max_length>`</max_length>");
					fw.write("\n\t\t\t\t<lowest_value>`</lowest_value>");
					fw.write("\n\t\t\t\t<highest_value>`</highest_value>");
					fw.write("\n\t\t\t\t<required>`</required>");
					fw.write("\n\t\t\t\t<format_mask>`</format_mask>");
					fw.write("\n\t\t\t\t<initial_value>"+strval[i]+"</initial_value>");
					fw.write("\n\t\t\t\t<isa_code_field>`</isa_code_field>");
					fw.write("\n\t\t\t\t<not_allowed_char>`</not_allowed_char>");
					fw.write("\n\t\t\t\t<separate_validation_function>'</separate_validation_function>");
					fw.write("\n\t\t\t\t<lovname>`</lovname>");
					fw.write("\n\t\t\t\t<lovqry>`</lovqry>");
					fw.write("\n\t\t\t\t<column_mapping>`</column_mapping>");
					fw.write("\n\t\t\t\t<lovreqd>n</lovreqd>");
					fw.write("\n\t\t\t\t<primary_key>n</primary_key>");
					fw.write("\n\t\t\t\t<save_required>n</save_required>");
					fw.write("\n\t\t\t\t<copy_value_from>`</copy_value_from>");
					fw.write("\n\t\t\t</field>");
				}
				String colId = strval[4]+"_"+strval[0];
				fw.write("\n\t\t\t<field id='"+colId+"'>");
				fw.write("\n\t\t\t\t<fieldquery>"+"`"+"</fieldquery>");
				fw.write("\n\t\t\t\t<column_nm>"+colId+"</column_nm>");
				fw.write("\n\t\t\t\t<database>n</database>");
				fw.write("\n\t\t\t\t<datatype>"+"varchar2"+"</datatype>");
				fw.write("\n\t\t\t\t<justify>"+"l"+"</justify>");
				fw.write("\n\t\t\t\t<case_restriction>`</case_restriction>");
				fw.write("\n\t\t\t\t<enabled>n</enabled>");
				fw.write("\n\t\t\t\t<max_length>`</max_length>");
				fw.write("\n\t\t\t\t<lowest_value>`</lowest_value>");
				fw.write("\n\t\t\t\t<highest_value>`</highest_value>");
				fw.write("\n\t\t\t\t<required>`</required>");
				fw.write("\n\t\t\t\t<format_mask>`</format_mask>");
				fw.write("\n\t\t\t\t<initial_value>`</initial_value>");
				fw.write("\n\t\t\t\t<isa_code_field>`</isa_code_field>");
				fw.write("\n\t\t\t\t<not_allowed_char>`</not_allowed_char>");
				fw.write("\n\t\t\t\t<separate_validation_function>`</separate_validation_function>");
				fw.write("\n\t\t\t\t<lovname>`</lovname>");
				fw.write("\n\t\t\t\t<lovqry>`</lovqry>");
				fw.write("\n\t\t\t\t<column_mapping>`</column_mapping>");
				fw.write("\n\t\t\t\t<lovreqd>n</lovreqd>");
				fw.write("\n\t\t\t\t<primary_key>n</primary_key>");
				fw.write("\n\t\t\t\t<save_required>n</save_required>");
				fw.write("\n\t\t\t\t<copy_value_from>`</copy_value_from>");
				fw.write("\n\t\t\t</field>");

				colId = "gridbox2_"+strval[0];
				fw.write("\n\t\t\t<field id='"+colId+"'>");
				fw.write("\n\t\t\t\t<fieldquery>`</fieldquery>");
				fw.write("\n\t\t\t\t<column_nm>"+colId+"</column_nm>");
				fw.write("\n\t\t\t\t<database>n</database>");
				fw.write("\n\t\t\t\t<datatype>"+"varchar2"+"</datatype>");
				fw.write("\n\t\t\t\t<justify>"+"l"+"</justify>");
				fw.write("\n\t\t\t\t<case_restriction>`</case_restriction>");
				fw.write("\n\t\t\t\t<enabled>n</enabled>");
				fw.write("\n\t\t\t\t<max_length>`</max_length>");
				fw.write("\n\t\t\t\t<lowest_value>`</lowest_value>");
				fw.write("\n\t\t\t\t<highest_value>`</highest_value>");
				fw.write("\n\t\t\t\t<required>`</required>");
				fw.write("\n\t\t\t\t<format_mask>`</format_mask>");
				fw.write("\n\t\t\t\t<initial_value>`</initial_value>");
				fw.write("\n\t\t\t\t<isa_code_field>`</isa_code_field>");
				fw.write("\n\t\t\t\t<not_allowed_char>`</not_allowed_char>");
				fw.write("\n\t\t\t\t<separate_validation_function>`</separate_validation_function>");
				fw.write("\n\t\t\t\t<lovname>`</lovname>");
				fw.write("\n\t\t\t\t<lovqry>`</lovqry>");
				fw.write("\n\t\t\t\t<column_mapping>`</column_mapping>");
				fw.write("\n\t\t\t\t<lovreqd>n</lovreqd>");
				fw.write("\n\t\t\t\t<primary_key>n</primary_key>");
				fw.write("\n\t\t\t\t<save_required>n</save_required>");
				fw.write("\n\t\t\t\t<copy_value_from>`</copy_value_from>");
				fw.write("\n\t\t\t</field>");

				fw.write("\n\t\t</fields>");
				fw.write("\n\t</table>");
			}
		}
		catch(Exception e)
		{
			System.out.println("Exception Occured in  link Qry  "+e);
		}
	}
}
