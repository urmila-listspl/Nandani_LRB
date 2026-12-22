<link rel="stylesheet" href="../csslib/common.css">
<!--<script src="../jslib/library.js"></script>-->
<script src="../jslib/commonLibrary.js"></script>
<script src="../jslib/commonTree.js"></script>
<script src="../jslib/grid/dhtmlXGrid.js"></script>

		<table class="form_headerandfooter_bgclr">
			<tr>
			  <td width="290" class="for_tabledata_right"><div align="left">
			    <input type="button" name="Delete_Row" id="Delete_Row" value="Delete Row"  class="for_largebutton" accesskey="D" onClick="deleteRow_fun()" style="display:none" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
				<input type="button" style="display:none" name="Delete_Entry" id="Delete Entry" value="Delete Entry"  class="for_largebutton" accesskey="E" onClick="deleteEntry()" onFocus="doOnFieldFocus(this)" onBlur="doOnFieldBlur(this)">
			
		      </div>
			  </td>
			  <td class="for_tabledata_right"><input type="button" name="Search" id="Search"  value="Search"  class="for_smallbutton" accesskey="S" onClick="search_fun()" style="visibility:hidden" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)">					
					<input type="button" name="First" id="First" value="&lt;&lt;"  class="for_smallbutton" accesskey="F" onClick="firstRow_fun()" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)">
					<input type="button" name="Previous" id="Previous" value="&lt;"  class="for_smallbutton" accesskey="P" onClick="previousRow_fun()" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)">
					<input type="button" name="Next"  id="Next" value="&gt;"  class="for_smallbutton" accesskey="N" onClick="nextRow_fun()" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)">
					<input type="button" name="Last"  id="Last" value="&gt;&gt;"  class="for_smallbutton" accesskey="L" onClick="lastRow_fun()" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)">
					<input type="button" name="Save" id="Save"  value="Save"  class="for_smallbutton" accesskey="S" onClick="save_fun()" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)">
						<input type="button" name="Run_Report_Pdf" id="Run_Report_Pdf" value="Report In HTML" class="for_largebutton" accesskey="R" onClick="myReport();createPdforExcle('P');" style="display:none" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)">	
			   		<input type="button" name="Run_Report_Excel" id="Run_Report_Excel" value="Report In Excel" class="for_largebutton" accesskey="R" onClick="myReport();createPdforExcle('E');" style="display:none" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)">
					<input type="button"  name="Reset"  id="Reset" value="Reset" class="for_smallbutton" accesskey="R" onClick="resetForm_fun()" onFocus="doOnFieldFocus(this)"  onBlur="doOnFieldBlur(this)" >
					
					<input type="button" name="Return"  id="Return" value="Return" class="for_smallbutton" accesskey="U" onClick="returnToMenu()" onFocus="doOnFieldFocus(this)"   onBlur="doOnFieldBlur(this)" >
					
			 	</td>
			</tr>
		</table>